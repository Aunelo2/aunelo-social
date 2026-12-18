// node render.js stills [slug...]  -> out/still_<slug>_<t>.jpg
// node render.js full [slug...]    -> out/<slug>[_4x5].mp4   (FORMAT=9x16 Standard, oder 4x5)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const videos = require('./hooks.js');
const DIR = __dirname, FPS = 30, TOTAL = 13.0, CUT = 3.0;
const F = process.env.FORMAT || '9x16';
const W = F === '16x9' ? 1920 : 1080, H = F === '16x9' || F === '1x1' ? 1080 : F === '4x5' ? 1350 : 1920, SUF = F === '9x16' ? '' : '_' + F;
const mode = process.argv[2] || 'stills';
const only = process.argv.slice(3);
const STILLS = [0, 1.0, 2.6, 5.9, 8.6, 9.8, 12.5];
function run(args) {
  return new Promise((res, rej) => { const p = spawn('ffmpeg', args, { stdio: ['ignore', 'ignore', 'pipe'] }); let e = ''; p.stderr.on('data', d => e += d); p.on('close', c => c === 0 ? res() : rej(new Error(e.slice(-1500)))); });
}
// Hintergrund: Hook-Clip bis 3,0 s (langsamer Zoom), harter Schnitt auf Stack-Clip.
async function buildBg(v, out) {
  const fit = `fps=${FPS},scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1,format=yuv420p`;
  const [hc, hs] = v.bg.hook, [sc, ss] = v.bg.stack;
  const need2 = TOTAL - CUT;
  const f = [
    `[0:v]trim=start=${hs},setpts=PTS-STARTPTS,${fit},zoompan=z='1+0.0006*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${W}x${H}:fps=${FPS},tpad=stop_mode=clone:stop_duration=${CUT},trim=duration=${CUT},setpts=PTS-STARTPTS[a]`,
    `[1:v]trim=start=${ss},setpts=PTS-STARTPTS,${fit},tpad=stop_mode=clone:stop_duration=${need2},trim=duration=${need2},setpts=PTS-STARTPTS[b]`,
    `[a][b]concat=n=2:v=1[v]`,
  ];
  await run(['-y', '-v', 'error', '-i', path.join(DIR, 'clips', hc + '.mp4'), '-i', path.join(DIR, 'clips', sc + '.mp4'), '-filter_complex', f.join(';'), '-map', '[v]', '-t', String(TOTAL), '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), out]);
}
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(DIR, 'scene.html'));
  await page.evaluate(async () => { for (const f of ['600 20px Fraunces', '700 20px Fraunces', '500 20px Inter', '600 20px Inter', '700 20px Inter', '800 20px Inter']) await document.fonts.load(f); });
  fs.mkdirSync(path.join(DIR, 'out'), { recursive: true });
  for (const v of videos) {
    if (only.length && !only.includes(v.slug)) continue;
    await page.evaluate(([v, W, H]) => window.setup(v, W, H), [v, W, H]);
    if (mode === 'stills') {
      for (const t of STILLS) { await page.evaluate(t => window.setT(t), t); await page.screenshot({ path: path.join(DIR, 'out', `still_${v.slug}${SUF}_${t}.jpg`), type: 'jpeg', quality: 80 }); }
      console.log('stills', v.slug); continue;
    }
    const bg = path.join(DIR, 'out', `${v.slug}${SUF}_bg.mp4`);
    await buildBg(v, bg);
    const n = Math.round(TOTAL * FPS);
    const outF = path.join(DIR, 'out', `${v.slug}${SUF}.mp4`);
    const sp = v.hook.special && v.hook.special.type;
    const hits = v.hook.lines.map((_, i) => sp ? 0.3 + i * 0.7 : [0, 0.75, 1.5][i]);
    const wav = path.join(DIR, 'out', `${v.slug}${SUF}.wav`);
    require('child_process').execFileSync('python3', [path.join(DIR, 'sound.py'), wav, JSON.stringify({ hits: sp ? [0, ...hits] : hits, special: sp || null, good: !!v.stack.good })]);
    const audio = ['-i', wav];
    const p = spawn('ffmpeg', ['-y', '-v', 'error', '-i', bg, '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(FPS), '-i', '-', ...audio,
      '-filter_complex', '[0:v][1:v]overlay=shortest=1,format=yuv420p[v]', '-map', '[v]', '-map', '2:a', '-frames:v', String(n), '-t', String(TOTAL),
      '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', outF + '.tmp.mp4'], { stdio: ['pipe', 'ignore', 'pipe'] });
    let err = ''; p.stderr.on('data', d => err += d);
    const done = new Promise(r => p.on('close', r));
    for (let i = 0; i < n; i++) {
      await page.evaluate(t => window.setT(t), i / FPS);
      const buf = await page.screenshot({ type: 'png', omitBackground: true });
      if (!p.stdin.write(buf)) await new Promise(r => p.stdin.once('drain', r));
    }
    p.stdin.end();
    if (await done !== 0) throw new Error(v.slug + ': ' + err);
    fs.renameSync(outF + '.tmp.mp4', outF); fs.unlinkSync(bg); fs.unlinkSync(wav);
    console.log('fertig', v.slug, F);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
