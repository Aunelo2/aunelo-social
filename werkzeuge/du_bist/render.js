// node render.js [stills|full] [slug...]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const videos = require('./videos.js');
const DIR = __dirname, FPS = 30, W = 1080, H = 1350;
const mode = process.argv[2] || 'stills';
const only = process.argv.slice(3);
const DESC = {
  handwerker: { A: 'Hände mit Farbrolle an der Wand, Abendsonne', B: 'Handy leuchtet im Transporter, Dämmerung', C: 'Transportertür wird geschlossen, Sonnenuntergang' },
  hausverwalter: { A: 'Mehrfamilienhaus von außen, Morgenlicht', B: 'Wasserfleck an der Decke breitet sich aus', C: 'Handwerker mit Werkzeugkiste im Treppenhaus' },
  vermieter: { A: 'Riss in der Wand, Kamera fährt entlang', B: 'Hand fotografiert feuchten Fleck mit dem Handy', C: 'Helles, ruhiges Wohnzimmer' },
  friseur: { A: 'Hände schneiden Haare mit der Schere', B: 'Handy klingelt auf dem Empfangstresen', C: 'Leerer Salon am Abend, Handy leuchtet auf' },
};
function run(cmd, args) {
  return new Promise((res, rej) => { const p = spawn(cmd, args, { stdio: ['pipe', 'ignore', 'pipe'] }); let err = ''; p.stderr.on('data', d => err += d); p.on('close', c => c === 0 ? res() : rej(new Error(err.slice(-800)))); p.stdin.end(); });
}
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(DIR, 'scene.html'));
  await page.evaluate(async () => { for (const f of ['600 20px Fraunces','700 20px Fraunces','500 20px Inter','600 20px Inter','700 20px Inter','800 20px Inter']) await document.fonts.load(f); });
  for (const v of videos) {
    if (only.length && !only.includes(v.slug)) continue;
    const parts = [];
    for (let i = 0; i < v.scenes.length; i++) {
      const s = v.scenes[i];
      const clipFile = s.clip ? path.join(DIR, 'clips', `${v.slug}_${s.clip}.mp4`) : null;
      const hasClip = !!(clipFile && fs.existsSync(clipFile));
      await page.evaluate(([s, v, h, ph]) => window.setup(s, v, h, ph), [s, { slug: v.slug, tool: v.tool }, hasClip, s.clip ? DESC[v.slug][s.clip] : '']);
      await page.evaluate(() => document.fonts.ready);
      if (mode === 'stills') {
        const t = s.type === 'app' ? s.dur - 0.5 : s.dur - 0.3;
        await page.evaluate(t => window.setT(t), t);
        await page.screenshot({ path: path.join(DIR, 'out', `still_${v.slug}_${i}.jpg`), type: 'jpeg', quality: 85 });
        continue;
      }
      const n = Math.round(s.dur * FPS);
      const out = path.join(DIR, 'out', `${v.slug}_${i}.tmp.mp4`);
      const enc = ['-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS)];
      let args;
      if (hasClip) {
        args = ['-y', '-v', 'error', '-i', clipFile, '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(FPS), '-i', '-',
          '-filter_complex', `[0:v]setpts=PTS-STARTPTS,fps=${FPS},scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},trim=duration=${s.dur},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=${s.dur}[bg];[bg][1:v]overlay=shortest=1,format=yuv420p[v]`,
          '-map', '[v]', '-frames:v', String(n), ...enc, out];
      } else {
        args = ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-frames:v', String(n), ...enc, out];
      }
      const p = spawn('ffmpeg', args, { stdio: ['pipe', 'ignore', 'pipe'] });
      let err = ''; p.stderr.on('data', d => err += d);
      const done = new Promise(r => p.on('close', r));
      for (let f = 0; f < n; f++) {
        await page.evaluate(t => window.setT(t), f / FPS);
        const buf = hasClip ? await page.screenshot({ type: 'png', omitBackground: true }) : await page.screenshot({ type: 'jpeg', quality: 92 });
        if (!p.stdin.write(buf)) await new Promise(r => p.stdin.once('drain', r));
      }
      p.stdin.end();
      const code = await done;
      if (code !== 0) throw new Error(`${v.slug} scene ${i}: ${err}`);
      const fin = out.replace('.tmp.mp4', '.mp4'); fs.renameSync(out, fin); parts.push(fin);
      console.log('scene', v.slug, i, hasClip ? '(clip)' : '');
    }
    if (mode === 'stills') continue;
    const list = path.join(DIR, 'out', `${v.slug}_list.txt`);
    fs.writeFileSync(list, parts.map(p => `file '${p}'`).join('\n'));
    const tmp = path.join(DIR, 'out', `${v.slug}_v.mp4`);
    await run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', tmp]);
    const total = v.scenes.reduce((a, s) => a + s.dur, 0);
    const final = path.join(DIR, 'out', `Du_bist_${v.slug}.tmp.mp4`);
    await run('ffmpeg', ['-y', '-v', 'error', '-i', tmp, '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-t', String(total), '-c:v', 'copy', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', final]);
    fs.renameSync(final, final.replace('.tmp.mp4', '.mp4'));
    console.log('fertig', v.slug);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
