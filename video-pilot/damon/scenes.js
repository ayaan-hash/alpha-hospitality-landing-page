// "He said no": 28 s vertical Short in a tabloid paper-collage style. Words sit on the recorded voice (words.json).
// Key text stays between y = 200 and y = 1520; the top right corner and bottom fifth stay clear.
const DUR = 28, FPS = 24, YEL = '#ffd21a', HOT = '#e8261c', SEA = '#0b8f8a', DEEP = '#06413f', ROSE = '#ff5c8a', CREAM = '#f4efe2';
const A = layer(), B = layer(), img = {}, stick = {}, tone = {}, dotsBg = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK }, rb = { box: HOT }, yb = { box: YEL, color: INK }, ink = { color: INK };

function note(s, color = PAPER, y = 1800) { text(s, 540, y, 24, { font: 'mono', align: 'center', color, alpha: .75 }); }
// Tall, condensed headline type, centred on x with its baseline at y.
function tall(s, x, y, size, { k = 1.35, color = INK, rot = 0, pop = 1, stroke: st, w } = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); const f = w ? w / measure(s, size, 'bold') : 1; g.scale(f * pop, k * pop); setFont('bold', size); g.textAlign = 'center'; g.lineJoin = 'round';
  if (st) { g.strokeStyle = st; g.lineWidth = 30; g.strokeText(s, 0, 0); } g.fillStyle = color; g.fillText(s, 0, 0); g.restore();
}
const slap = (t, t0, d = .22) => 1 + .3 * (1 - out(prog(t, t0, d))); // lands from slightly larger
// Strip of paper with rough ends and a word or two on it.
function strip(s, x, y, size, { bg = HOT, color = PAPER, rot = -.035, pop = 1, pad = .35, k = 1.2 } = {}) {
  const w = measure(s, size, 'bold') + size * pad * 2, h = size * k * 1.12; g.save(); g.translate(x, y); g.rotate(rot); g.scale(pop, pop);
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 24; g.shadowOffsetY = 10; g.fillStyle = bg; g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2);
  for (let i = 1; i <= 8; i++) g.lineTo(w / 2 + (i % 2 ? 12 : -4) * (i < 8), -h / 2 + h * i / 8); for (let i = 0; i <= 8; i++) g.lineTo(-w / 2 - (i % 2 ? 12 : -4) * (i % 8 ? 1 : 0), h / 2 - h * i / 8);
  g.closePath(); g.fill(); g.shadowColor = 'transparent'; g.scale(1, k); setFont('bold', size); g.fillStyle = color; g.textAlign = 'center'; g.fillText(s, 0, size * .355); g.restore();
}
// Halftone sheet: flat colour with printed dots that grow away from the middle.
function sheet(c, d, t = 0) {
  const key = c + d; if (!dotsBg[key]) dotsBg[key] = drawTo(layer(W + 80, H + 80), () => { g.fillStyle = c; g.fillRect(0, 0, W + 80, H + 80); g.fillStyle = d; for (let j = 0; j < 70; j++) for (let i = 0; i < 42; i++) { const x = i * 28 + (j % 2) * 14, y = j * 29, r = clamp((Math.hypot(x - 580, (y - 900) * .75) - 330) / 900) * 17; if (r > 1) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } } });
  g.drawImage(dotsBg[key], -40 + Math.sin(t * .8) * 14, -40 + Math.cos(t * .8) * 14);
}
function rays(c, t, y = 900) { g.save(); g.translate(540, y); g.rotate(t * .05); g.fillStyle = c; for (let i = 0; i < 14; i++) { g.rotate(Math.PI / 7); g.beginPath(); g.moveTo(0, 0); g.lineTo(-150, -1500); g.lineTo(150, -1500); g.fill(); } g.restore(); }
// Cut-out with a white sticker edge: image point (ax, ay) lands on (x, y).
function cut(id, ax, ay, x, y, s, rot = 0) { const m = stick[id]; g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.imageSmoothingQuality = 'high'; g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 40; g.shadowOffsetY = 14; g.drawImage(m, -ax - 30, -ay - 30); g.restore(); }
function card(m, sx, sy, sw, sh, x, y, w, h, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 40; g.shadowOffsetY = 16; g.fillStyle = '#fbfaf5'; g.fillRect(-w / 2 - 26, -h / 2 - 26, w + 52, h + 120); g.shadowColor = 'transparent'; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx, sy, sw, sh, -w / 2, -h / 2, w, h); g.fillStyle = 'rgba(255,225,120,.8)'; g.fillRect(-110, -h / 2 - 62, 220, 62); g.restore(); }
function ticket(x, y, w, rot, c) { const h = w * .44; g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = c; g.beginPath(); g.rect(-w / 2, -h / 2, w, h); for (const q of [-1, 1]) { g.moveTo(q * w / 2 + h * .16, 0); g.arc(q * w / 2, 0, h * .16, 0, 2 * Math.PI); } g.clip('evenodd'); g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = 'rgba(60,20,0,.45)'; g.lineWidth = 4; g.strokeRect(-w * .38, -h * .36, w * .76, h * .72); text('TICKET', 0, h * .14, w * .15, { font: 'bold', align: 'center', color: 'rgba(60,20,0,.6)' }); g.restore(); }
// Torn strip along the bottom: hides where a photo ends and carries its credit.
function foot(s, y = 1700, bg = INK, color = PAPER) { g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 24; for (const [o, c] of [[-16, '#fffdf6'], [0, bg]]) { g.fillStyle = c; g.beginPath(); g.moveTo(-60, H + 60); for (let i = -1; i <= 31; i++) g.lineTo(i * 36, y + o * (1 + hash(i * 3.3)) + (hash(i * 7.7 + y) - .5) * 26); g.lineTo(W + 60, H + 60); g.fill(); g.shadowColor = 'transparent'; } g.restore(); if (s) note(s, color, Math.max(1790, y + 90)); }
function bubble(x, y, w, h, tx, ty, c = PAPER) { g.save(); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 30; g.shadowOffsetY = 12; g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, 60); g.fill(); g.shadowColor = 'transparent'; g.beginPath(); g.moveTo(x + w * .52, y + h - 6); g.lineTo(tx, ty); g.lineTo(x + w * .7, y + h - 6); g.fill(); g.restore(); }

const scenes = [
  [0, t => { // THUMBNAIL, held still: Matt Damon says he...
    sheet(YEL, '#f7a80e'); rays('rgba(255,244,170,.55)', 0, 850); const z = .9 + t * .012;
    tall('$250M?', 540, 520, 300, { w: 980, k: 1.42 }); cut('damon', 590, 1000, 540, 1300, z);
    strip('HE SAID NO', 540, 1420, 158); foot('', 1700);
  }],
  [.96, t => { // turned down Avatar. / And a ten percent cut.
    const u = t - .96;
    if (t < 2.44) {
      sheet(HOT, '#b3140e', t); tall('AVATAR', 540, 860, 330, { w: 1000, k: 1.7, color: '#ff8d7f' }); if (t > 1.5) { tall('AVATAR', 540, 860, 330, { w: 1000, k: 1.7, color: PAPER, pop: slap(t, 1.53) }); }
      const p = prog(t, 1.75, .25); if (p) stroke([[30, 850], [1050, 560]], p, INK, 34); cut('indy', 640, 0, 540, 640 - u * 14, .88, -.02);
      line([['Matt', -1, wb], ['Damon', -1, wb], ['says', -1, yb], ['he', -1, wb]], 540, 270, 92, t, .42); line([['turned', .99, wb], ['down', 1.26, wb]], 540, 1400, 124, t, .42); foot('Photo (2019): Zach Catanzareti, CC BY 2.0'); return;
    }
    sheet('#0e7a3c', '#075a29', t); const p = out(prog(t, 2.62, .35)), cx = 540, cy = 930, R = 350, a0 = -Math.PI / 2 - .314, a1 = a0 + .628;
    g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 40; g.shadowOffsetY = 16; g.fillStyle = CREAM; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, a1, a0 + 2 * Math.PI); g.fill();
    g.fillStyle = YEL; g.beginPath(); g.moveTo(cx, cy - 130 * p); g.arc(cx, cy - 130 * p, R, a0, a1); g.fill(); g.restore();
    tall('10%', 540, 1130, 330, { k: 1.25, color: HOT, pop: t < 2.62 ? 0.001 : slap(t, 2.62) });
    line([['And', 2.47], ['a', 2.57], ['ten', 2.62, { font: 'serif', k: 1.3, color: YEL }], ['percent', 2.9, { font: 'serif', k: 1.3, color: YEL }]], 540, 330, 116, t, .28); line([['cut', 3.27, wb]], 540, 1460, 130, t); strip('The deal, as Damon tells it', 540, 1590, 56, { bg: INK, rot: 0, k: 1.05 });
  }],
  [4, t => { // The movie made almost three billion dollars.
    sheet('#ff7a1a', '#e35400', t); const n = 30; for (let i = 0; i < n; i++) { const p = clamp((t - 3.9 - i * .035) / .45); if (!p) continue; const x = 80 + hash(i) * 920, fy = 1760 - Math.floor(i / 3) * 95; ticket(x, lerp(-200, fy, p * p), 330, (hash(i + 50) - .5) * .7, ['#ffd98a', '#fff0c4', '#ffc24d'][i % 3]); }
    const v = 2.9 * out(prog(t, 3.8, 1.5)), s = '$' + v.toFixed(1) + 'B'; tall(s, 540, 985, 330, { w: 940, k: 1.6, color: INK, stroke: PAPER });
    line([['The', 4.06, ink], ['movie', 4.12, ink], ['made', 4.39, ink]], 540, 270, 118, t); line([['almost', 4.58, wb], ['three', 4.98, bb], ['billion', 5.29, bb]], 540, 415, 104, t, .42); line([['dollars', 5.73, bb]], 540, 1180, 116, t);
    if (t > 4.9) strip('Worldwide ticket sales', 540, 1330, 54, { bg: PAPER, color: INK, rot: 0, k: 1 });
  }],
  [6.75, t => { // Some reports say his cut could have been two hundred and fifty million.
    const u = t - 6.75; g.fillStyle = CREAM; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(20,20,20,.16)'; g.lineWidth = 10; for (let y = 1160; y < 1900; y += 34) { g.beginPath(); g.moveTo(60, y); g.lineTo(440, y); g.stroke(); }
    line([['Some', 6.81, ink], ['reports', 7.07, { font: 'serif', k: 1.25, color: HOT }], ['say', 7.56, ink]], 540, 300, 116, t); line([['his', 7.79, ink], ['cut', 7.96, ink], ['could', 8.34, ink], ['have', 8.78, ink], ['been', 8.91, ink]], 540, 430, 92, t);
    g.fillStyle = INK; g.fillRect(60, 480, 960, 8); g.fillRect(60, 498, 960, 3);
    if (t >= 9.19) { const p = out(prog(t, 9.5, .45)); g.fillStyle = YEL; g.fillRect(70, 640, 940 * p, 300); }
    const q = t < 9.19; tall(q ? '$???M' : '$250M', 540, 935, 320, { w: 940, k: 1.45, color: q ? 'rgba(5,7,10,.18)' : INK, pop: q ? 1 : slap(t, 9.19) });
    g.save(); g.translate(735, 1360); g.rotate(.025); g.scale(1 + u * .008, 1 + u * .008); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; g.fillStyle = '#fffdf6'; g.fillRect(-290, -330, 580, 690); g.shadowColor = 'transparent'; g.beginPath(); g.rect(-265, -305, 530, 640); g.clip(); g.fillStyle = '#d8d1bd'; g.fillRect(-265, -305, 530, 640); g.drawImage(tone.half, -640 * .56, -500 * .56, 1280 * .56, 1665 * .56); g.restore();
    line([['million', 9.81, rb]], 235, 1110, 96, t); strip('Press estimate', 240, 1280, 54, { bg: INK, rot: -.02, k: 1.05 }); strip('not confirmed', 235, 1365, 54, { bg: INK, rot: -.02, k: 1.05 }); foot('Photo (2024): Elena Ternovaja, CC BY-SA 3.0');
  }],
  [10.75, t => { // He says you will never meet an actor who turned down more money.
    const u = t - 10.75; sheet(ROSE, '#e63a6c', t); cut('smile', 640, 113, 540, 800, .87 + u * .008); foot('Photo (Berlin, 2024): Harald Krichel, CC BY-SA 4.0'); bubble(60, 290, 960, 495, 640, 860);
    line([['He', 10.81], ['says', 10.87]], 540, 250, 88, t);
    line([['“You', 11.22, ink], ['will', 11.38, ink], ['never', 11.57, { font: 'serif', k: 1.3, color: HOT }]], 540, 400, 98, t, .28); line([['meet', 11.88, ink], ['an', 12.15, ink], ['actor', 12.23, ink]], 540, 510, 98, t, .28); line([['who', 12.7, ink], ['turned', 12.84, ink], ['down', 13.16, ink]], 540, 620, 98, t, .28); line([['more', 13.47, { font: 'serif', k: 1.3, color: HOT }], ['money.”', 13.67, { font: 'serif', k: 1.3, color: HOT }]], 540, 738, 98, t, .28);
    strip('Matt Damon, Cannes, 2021', 540, 1560, 58, { bg: INK, rot: 0, k: 1.05 });
  }],
  [14.5, t => { // So why say no? He says he was busy with a Bourne movie.
    const u = t - 14.5;
    if (t < 15.86) { sheet('#5a2bd6', '#3d14ad', t); line([['So', 14.56], ['why', 14.69], ['say', 14.91]], 540, 320, 124, t); tall('NO?', 540, 850, 480, { w: 980, k: 1.35, color: t < 15.18 ? '#7a50ea' : YEL, pop: t < 15.18 ? 1 : slap(t, 15.18) }); cut('stare', 640, 860, 540, 1400, .88 + u * .02); foot('Photo (2024): Elena Ternovaja, CC BY-SA 3.0'); return; }
    sheet('#2a6df0', '#174fc4', t); const v = t - 15.86; g.save(); g.translate(540, 950); g.rotate(.03); g.fillStyle = PAPER; g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 40; g.fillRect(-460, -480, 920, 960); g.shadowColor = 'transparent'; g.fillStyle = HOT; g.fillRect(-460, -480, 920, 120); text('SCHEDULE', 0, -392, 78, { font: 'bold', align: 'center' });
    for (let i = 0; i < 24; i++) { const x = -435 + (i % 6) * 147, y = -335 + Math.floor(i / 6) * 200; g.strokeStyle = '#cfccc0'; g.lineWidth = 4; g.strokeRect(x, y, 135, 185); const p = prog(t, 15.95 + i * .035, .12); if (p) { stroke([[x + 22, y + 32], [x + 113, y + 153]], p, HOT, 14); stroke([[x + 113, y + 32], [x + 22, y + 153]], p, HOT, 14); } } g.restore();
    const k = 1 - out(prog(t, 15.86, .3)); card(img.tiff, 330, 0, 560, 700, 540 + k * 500, 960, 500, 625, -.05 + v * .008); if (t >= 16.45) strip('BUSY', 540, 1275, 190, { bg: YEL, color: INK, rot: -.09, pop: slap(t, 16.45) });
    line([['He', 15.89], ['says', 15.98], ['he', 16.22], ['was', 16.29]], 540, 330, 110, t); line([['with', 16.84, wb], ['a', 17.01, wb], ['Bourne', 17.05, bb], ['movie', 17.45, bb]], 540, 1530, 96, t, .42); note('Photo (Toronto, 2008): christopherharte, CC BY-SA 2.0');
  }],
  [18.25, t => { // But James Cameron, who made Avatar, tells it differently.
    const u = t - 18.25;
    if (t < 20.5) { sheet(SEA, DEEP, t); rays('rgba(120,235,220,.12)', t, 1000); line([['But', 18.31, it]], 540, 235, 96, t); tall('JAMES', 540, 420, 140, { w: 470, color: '#9ff0e2', pop: t < 18.4 ? .001 : slap(t, 18.4) }); tall('CAMERON', 540, 665, 195, { w: 940, color: PAPER, pop: t < 18.79 ? .001 : slap(t, 18.79) }); cut('jc2', 520, 20, 540, 640, 1.07 + u * .012); foot('Photo (2016): Gage Skidmore, CC BY-SA 2.0');
      line([['who', 19.33, wb], ['made', 19.44, wb], ['Avatar', 19.66, yb]], 540, 1530, 108, t, .42); return; }
    sheet(YEL, '#f7a80e', t); const v = t - 20.5; cut('jc4', 760, 420, 560, 1000, 1.05 + v * .03); foot('Photo (2016): Gage Skidmore, CC BY-SA 2.0'); line([['tells', 20.58, bb], ['it', 20.88, bb]], 625, 560, 124, t, .42); line([['differently', 20.97, { ...rb, font: 'bold' }]], 540, 1440, 150, t);
  }],
  [21.75, t => { // He says they talked, but Damon was never offered the part.
    const u = t - 21.75, hit = t >= 23.75; sheet(hit ? '#c4171d' : '#0a6f86', hit ? '#8d0a10' : '#064b5c', t); const m = 1 + u * .014;
    cut('jc1', 640, 25, 540, 800, m * .87); foot('Cameron to The Hollywood Reporter, December 2025', 1650); note('Photo (2016): Gage Skidmore, CC BY-SA 3.0', PAPER, 1835);
    if (!hit) line([['He', 21.81], ['says', 21.87], ['they', 22.12]], 540, 300, 108, t); if (!hit) { bubble(170, 370, 740, 220, 640, 690); line([['talked', 22.25, { font: 'serif', k: 1.3, color: INK }]], 540, 530, 150, t); if (t < 22.25) for (let i = 0; i < 3; i++) square(460 + i * 80, 480 - 12 * Math.sin(t * 12 - i), 34, INK); }
    line([['but', 22.96, wb], ['Damon', 23.13, yb], ['was', 23.58, wb]], 540, hit ? 290 : 785, 100, t, .42);
    if (hit) { tall('NEVER', 540, 610, 230, { w: 880, k: 1.3, color: PAPER, pop: slap(t, 23.75) }); if (t >= 24.1) strip('OFFERED', 540, 735, 150, { bg: PAPER, color: HOT, pop: slap(t, 24.1), rot: -.03 }); line([['the', 24.46, bb], ['part', 24.53, bb]], 540, 885, 84, t, .42); }
  }],
  [25.25, t => { // So, who do you believe?
    const u = t - 25.25, k = 1 - out(prog(t, 25.25, .3)), z = u * .01; const seam = [[600, 0]]; for (let i = 1; i <= 24; i++) seam.push([600 - i * 5 + (hash(i * 3.1) - .5) * 40, i * 80]);
    g.save(); g.translate(-k * 200, 0); sheet(YEL, '#f7a80e', t); cut('damon', 590, 560, 275, 1010, .64 + z); g.restore();
    const side = o => { g.beginPath(); g.moveTo(1200, 0); seam.forEach(([x, y]) => g.lineTo(x + o, y)); g.lineTo(1200, 1920); g.closePath(); };
    g.save(); g.translate(k * 200, 0); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40; side(-18); g.fillStyle = PAPER; g.fill(); g.shadowColor = 'transparent'; side(0); g.clip(); sheet(SEA, DEEP, t); cut('jc2', 590, 480, 815, 1010, .74 + z); g.restore();
    line([['So,', 25.31, bb], ['who', 25.57, bb]], 540, 330, 128, t, .42); line([['do', 25.74, bb], ['you', 25.8, bb], ['believe?', 25.96, { ...rb, font: 'bold' }]], 540, 490, 124, t, .42);
    strip('DAMON', 262, 1375, 92, { rot: -.03, bg: INK }); strip('CAMERON', 805, 1375, 92, { rot: .03, bg: INK });
    foot('Photos: Harald Krichel, CC BY-SA 4.0; Gage Skidmore, CC BY-SA 2.0', 1590); strip('says he said no', 262, 1490, 54, { bg: PAPER, color: INK, rot: -.03, k: 1.05 }); strip('says no offer', 805, 1490, 54, { bg: PAPER, color: INK, rot: .03, k: 1.05 });
  }],
];
// [transition, seconds, direction]: torn paper pulled across, or a sheet slapped down.
const enter = { .96: ['slam', .16], 4: ['tear', .34, 0], 6.75: ['drop', .3], 10.75: ['tear', .34, 1], 14.5: ['slam', .18], 18.25: ['tear', .4, 2], 21.75: ['drop', .3], 25.25: ['slam', .18] };
const hits = [2.44, 9.19, 15.18, 15.86, 20.5, 23.75];

function tear(src, p, dir) { // the new sheet is pulled in behind a rough white edge: from below, right or left
  const e = inout(p), path = o => { g.beginPath(); const v = dir === 0, L = v ? W : H, n = 40; const at = i => { const s = i / n * L, r = (hash(i * 5.7 + dir * 31) - .5) * 70 + Math.sin(i * .5) * 30; const d = lerp(v ? H + 100 : W + 100, -100, e) + r - o * (1 + hash(i * 9.1) * .8); return v ? [s, d] : [dir === 1 ? d : W - d, s]; };
    g.moveTo(...at(0)); for (let i = 1; i <= n; i++) g.lineTo(...at(i)); if (v) { g.lineTo(W, H + 300); g.lineTo(0, H + 300); } else { const X = dir === 1 ? W + 300 : -300; g.lineTo(X, H); g.lineTo(X, 0); } g.closePath(); };
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40; path(30); g.fillStyle = '#fffdf6'; g.fill(); g.restore(); g.save(); path(0); g.clip(); g.drawImage(src, 0, 0); g.restore();
}
function render(t) { // replaces the engine's player: this Short has its own transitions
  let i = scenes.length - 1; while (scenes[i][0] > t) i--;
  const [t0, fn] = scenes[i], [kind, d, dir] = enter[t0] || []; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && t < t0 + d) {
    drawTo(A, () => scenes[i - 1][1](t0 - .001)); drawTo(B, () => fn(t)); const p = prog(t, t0 - 1 / FPS, d + 1 / FPS); g.drawImage(A, 0, 0);
    if (kind === 'tear') tear(B, p, dir);
    else { const s = kind === 'slam' ? 1.25 - .25 * out(p) : 1, r = (kind === 'slam' ? .05 : -.12) * (1 - out(p)), y = kind === 'drop' ? -H * (1 - out(p)) : 0; g.save(); g.translate(W / 2, H / 2 + y); g.rotate(r); g.scale(s, s); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 60; g.drawImage(B, -W / 2, -H / 2); g.restore(); }
  } else fn(t);
  for (const h of hits) if (t >= h && t < h + .2) { const a = 1 - (t - h) / .2, c = A.getContext('2d'); c.drawImage(main.canvas, 0, 0); cam(1 + .05 * a, (hash(Math.floor(t * 24)) - .5) * 26 * a, (hash(Math.floor(t * 24) + 5) - .5) * 26 * a, () => g.drawImage(A, 0, 0)); }
  finish(t, .1);
}

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  const cuts = ['damon', 'smile', 'stare', 'indy', 'jc1', 'jc2', 'jc4']; await Promise.all([...cuts.map(k => get(k, `photos/${k}.webp`)), get('tiff', 'photos/tiff.jpg')]);
  for (const k of cuts) { const m = img[k], w = m.width + 60, h = m.height + 60, s = drawTo(layer(w, h), () => { g.drawImage(m, 30, 30); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); }); stick[k] = drawTo(layer(w, h), () => { for (let a = 0; a < 24; a++) g.drawImage(s, Math.cos(a * Math.PI / 12) * 14, Math.sin(a * Math.PI / 12) * 14); g.drawImage(m, 30, 30); }); }
  tone.half = drawTo(layer(1280, 1665), () => { // newsprint: dots sized by how dark the photo is
    const m = img.stare, c = layer(m.width, m.height), q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(m, 0, 0); const d = q.getImageData(0, 0, m.width, m.height).data, n = 11; g.fillStyle = INK;
    for (let j = 0; j * n < m.height; j++) for (let i = 0; i * n < m.width; i++) { const x = Math.min(m.width - 1, Math.round(i * n + (j % 2) * n / 2)), y = j * n, o = (y * m.width + x) * 4; if (d[o + 3] < 120) continue; const l = (d[o] * .3 + d[o + 1] * .59 + d[o + 2] * .11) / 255, r = Math.sqrt(clamp(1.08 - l * 1.25)) * n * .72; if (r > .6) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } } });
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
