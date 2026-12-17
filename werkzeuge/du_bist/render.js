// node render.js full [slug...]      -> out/Du_bist_<slug>.mp4
// node render.js stills [slug...]    -> out/still_<slug>_<t>.jpg (Prüfbilder)
// Clips: clips/<slug>_A.mp4, _B.mp4, _C.mp4 (9:16 oder 4:5). Fehlt einer, erscheint ein Platzhalter.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const videos = require('./videos.js');
const DIR = __dirname, FPS = 30;
const F = process.env.FORMAT || '4x5';
const W = F === '16x9' ? 1920 : 1080, H = F === '16x9' ? 1080 : F === '9x16' ? 1920 : 1350, SUF = F === '4x5' ? '' : '_' + F;
const T = { prob: 2.8, rel: 8.0, pay: 14.0, end: 17.2, total: 21.4 };
const mode = process.argv[2] || 'stills';
const only = process.argv.slice(3);
const STILLS = [1.6, 7.6, 9.4, 13.2, 15.8, 20.5];
const DESC = {
  handwerker: { A: 'Hände mit Farbrolle an der Wand, Abendsonne', B: 'Handy leuchtet im Transporter, Dämmerung', C: 'Transportertür wird geschlossen, Sonnenuntergang' },
  hausverwalter: { A: 'Mehrfamilienhaus von außen, Morgenlicht', B: 'Wasserfleck an der Decke breitet sich aus', C: 'Handwerker mit Werkzeugkiste im Treppenhaus' },
  vermieter: { A: 'Riss in der Wand, Kamera fährt entlang', B: 'Hand fotografiert feuchten Fleck mit dem Handy', C: 'Helles, ruhiges Wohnzimmer' },
  friseur: { A: 'Hände schneiden Haare mit der Schere', B: 'Handy klingelt auf dem Empfangstresen', C: 'Leerer Salon am Abend, Handy leuchtet auf' },
};
const dur = f => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
function run(args) {
  return new Promise((res, rej) => { const p = spawn('ffmpeg', args, { stdio: ['ignore', 'ignore', 'pipe'] }); let e = ''; p.stderr.on('data', d => e += d); p.on('close', c => c === 0 ? res() : rej(new Error(e.slice(-1500)))); });
}
// Hintergrundspur aus den Clips: A, weich in B (verlangsamt, falls zu kurz), C ab der Auflösung
async function buildBg(slug, clips, out) {
  const fit = `fps=${FPS},scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1,format=yuv420p`;
  const inputs = [], f = [];
  const need = { A: T.prob + 0.25, B: T.rel + 1.0 - (T.prob - 0.25), C: T.total - T.pay + 0.2 };
  ['A', 'B', 'C'].forEach((k, i) => {
    if (clips[k]) {
      inputs.push('-i', clips[k]);
      const d = dur(clips[k]); const slow = d < need[k] ? need[k] / d : 1;
      f.push(`[${i}:v]setpts=${slow.toFixed(4)}*(PTS-STARTPTS),${fit},tpad=stop_mode=clone:stop_duration=${need[k]},trim=duration=${need[k]},setpts=PTS-STARTPTS[${k}]`);
    } else {
      inputs.push('-f', 'lavfi', '-i', `color=c=black:s=${W}x${H}:r=${FPS}:d=${need[k]}`);
      f.push(`[${i}:v]format=yuv420p,setsar=1[${k}]`);
    }
  });
  const abLen = need.A + need.B - 0.5;
  const fill = T.total - abLen;
  f.push(`[A][B]xfade=transition=fade:duration=0.5:offset=${(T.prob - 0.25).toFixed(2)}[AB]`);
  f.push(`[C]tpad=start_mode=clone:start_duration=${(fill - need.C).toFixed(3)}[Cp]`);
  f.push(`[AB][Cp]concat=n=2:v=1[v]`);
  await run(['-y', '-v', 'error', ...inputs, '-filter_complex', f.join(';'), '-map', '[v]', '-t', String(T.total), '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), out]);
}
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(DIR, 'scene.html'));
  await page.evaluate(async () => { for (const f of ['600 20px Fraunces', '700 20px Fraunces', '500 20px Inter', '600 20px Inter', '700 20px Inter', '800 20px Inter']) await document.fonts.load(f); });
  fs.mkdirSync(path.join(DIR, 'out'), { recursive: true });
  for (const v of videos) {
    if (only.length && !only.includes(v.slug)) continue;
    const clips = {};
    for (const k of ['A', 'B', 'C']) { const c = path.join(DIR, 'clips', `${(v.clipsFrom && v.clipsFrom[k]) || v.slug}_${k}.mp4`); if (fs.existsSync(c)) clips[k] = c; }
    const has = { A: !!clips.A, B: !!clips.B, C: !!clips.C };
    await page.evaluate(([v, h, d, W, H]) => window.setup(v, h, d, W, H), [v, has, process.env.NOPH ? { A: '', B: '', C: '' } : { ...DESC.handwerker, A: 'Einstieg ' + v.hook.big.replace('?', '') + ' bei der Arbeit (Hände, Werkzeug)', ...(DESC[v.slug] || {}) }, W, H]);
    if (mode === 'stills') {
      for (const t of STILLS) { await page.evaluate(t => window.setT(t), t); await page.screenshot({ path: path.join(DIR, 'out', `still_${v.slug}${SUF}_${t}.jpg`), type: 'jpeg', quality: 85 }); }
      continue;
    }
    const bg = path.join(DIR, 'out', `${v.slug}${SUF}_bg.mp4`);
    await buildBg(v.slug, clips, bg);
    const n = Math.round(T.total * FPS);
    const tmp = path.join(DIR, 'out', `Du_bist_${v.slug}${SUF}.tmp.mp4`);
    const p = spawn('ffmpeg', ['-y', '-v', 'error', '-i', bg, '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(FPS), '-i', '-',
      '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo',
      '-filter_complex', '[0:v][1:v]overlay=shortest=1,format=yuv420p[v]', '-map', '[v]', '-map', '2:a', '-frames:v', String(n), '-t', String(T.total),
      '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-c:a', 'aac', '-movflags', '+faststart', tmp], { stdio: ['pipe', 'ignore', 'pipe'] });
    let err = ''; p.stderr.on('data', d => err += d);
    const done = new Promise(r => p.on('close', r));
    for (let i = 0; i < n; i++) {
      await page.evaluate(t => window.setT(t), i / FPS);
      const buf = await page.screenshot({ type: 'png', omitBackground: true });
      if (!p.stdin.write(buf)) await new Promise(r => p.stdin.once('drain', r));
    }
    p.stdin.end();
    if (await done !== 0) throw new Error(v.slug + ': ' + err);
    fs.renameSync(tmp, tmp.replace('.tmp.mp4', '.mp4'));
    fs.unlinkSync(bg);
    console.log('fertig', v.slug, Object.keys(clips).length ? 'Clips: ' + Object.keys(clips).join(',') : 'mit Platzhaltern');
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
