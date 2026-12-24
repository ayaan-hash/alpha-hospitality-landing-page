// node render.mjs            -> out/altman-pilot.mp4
// node render.mjs range 4 9  -> re-render only seconds 4-9, reuse the other frames
// node render.mjs still 4.5  -> out/still-4.5.jpg (any number of times)
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import os from 'os'; import { execFileSync } from 'child_process';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = import.meta.dirname, outDir = path.join(root, 'out'), FPS = 24, DUR = 30; fs.mkdirSync(outDir, { recursive: true });
const srv = http.createServer((q, r) => { const f = path.join(root, path.normalize(q.url.split('?')[0])); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png' }[path.extname(f)] || 'text/plain' }); r.end(d); }); });
await new Promise(r => srv.listen(0, r));
const browser = await chromium.launch();
const open = async () => { const p = await browser.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); }); await p.goto(`http://localhost:${srv.address().port}/index.html`); await p.evaluate(() => window.ready); return p; };
const shot = async (p, t, f) => fs.writeFileSync(f, Buffer.from((await p.evaluate(t => { render(t); return document.getElementById('c').toDataURL('image/jpeg', .96); }, t)).split(',')[1], 'base64'));
const [mode, ...times] = process.argv.slice(2);
if (mode === 'still') { const p = await open(); for (const t of times) await shot(p, +t, path.join(outDir, `still-${t}.jpg`)); }
else {
  const tmp = path.join(outDir, 'frames'), range = mode === 'range', n = range ? Math.ceil(times[1] * FPS) : FPS * DUR; let next = range ? Math.floor(times[0] * FPS) : 0; fs.mkdirSync(tmp, { recursive: true });
  await Promise.all(Array.from({ length: Math.min(4, os.cpus().length) }, async () => { const p = await open(); while (next < n) { const i = next++; await shot(p, i / FPS, path.join(tmp, `${String(i).padStart(4, '0')}.jpg`)); } }));
  const audio = path.join(outDir, 'audio.wav');
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', FPS, '-i', path.join(tmp, '%04d.jpg'), '-i', audio, '-c:v', 'libx264', '-crf', '23', '-preset', 'fast', '-maxrate', '10M', '-bufsize', '20M', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', path.join(outDir, 'altman-pilot.mp4')]);
}
await browser.close(); srv.close();
