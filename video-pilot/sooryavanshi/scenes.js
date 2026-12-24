// "Fifteen": 43.5 s vertical Short about Vaibhav Sooryavanshi's 2026 records. Cuts sit on a 120 BPM grid.
// He is a minor and no photo of him has a clear licence, so he is never pictured: the batter is a plain silhouette.
// Shorts buttons cover the bottom and lower right, so key text stays above y = 1520.
const DUR = 43.5, FPS = 24, SKY = '#1667d9', FLAME = '#ff6a13', LIME = '#d4ff3a', NAVY = '#061a3d';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK }, OFF = -4000;
const ctr = { font: 'bold', align: 'center' };

function pic(m, scale, fx, fy, sx = 540, sy = 960, alpha = 1) { // image point (fx, fy) sits at screen point (sx, sy)
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(3,4,6,${a0})`); r.addColorStop(1, `rgba(3,4,6,${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function glow(c, y = 900, r1 = 1100, base = INK) { fill(base); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, base); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function credit(s, y = 1840) { text('Photo: ' + s, 540, y, 30, { font: 'mono', align: 'center', alpha: .9 }); }
function pop(s, x, y, size, t, t0, o = {}, from = 1.3) { if (t < t0) return; const k = from - (from - 1) * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); text(s, 0, 0, size, { ...ctr, ...o }); g.restore(); }
function tag(s, y, t, t0, { box = INK, color = PAPER, size = 40 } = {}) { // small mono label in a box that wipes open
  const p = out(prog(t, t0, .35)); if (!p) return; const w = measure(s, size, 'mono') + 48; g.save(); g.beginPath(); g.rect(540 - w / 2, y - size * 1.2, w * p, size * 1.75); g.clip(); g.fillStyle = box; g.fillRect(540 - w / 2, y - size * 1.2, w, size * 1.75); text(s, 540, y, size, { font: 'mono', align: 'center', color }); g.restore();
}
// The white ball used in one-day and T20 cricket, drawn once and stamped.
const ballC = layer(240, 240);
function makeBall() { drawTo(ballC, () => {
  g.save(); g.beginPath(); g.arc(120, 120, 114, 0, 7); g.clip(); const r = g.createRadialGradient(82, 72, 8, 120, 120, 122); r.addColorStop(0, '#ffffff'); r.addColorStop(.55, '#e9e7de'); r.addColorStop(1, '#8f9296'); g.fillStyle = r; g.fillRect(0, 0, 240, 240);
  g.strokeStyle = '#30343a'; for (const d of [-26, -10, 10, 26]) { g.lineWidth = Math.abs(d) > 15 ? 5 : 3; g.setLineDash([9, 7]); g.beginPath(); g.ellipse(120 + d, 120, 20, 116, 0, 0, 7); g.save(); g.beginPath(); g.rect(120 + d, 0, 140, 240); g.restore(); g.beginPath(); g.moveTo(120 + d, 2); g.quadraticCurveTo(150 + d, 120, 120 + d, 238); g.stroke(); }
  g.restore(); }); }
function ball(x, y, r, rot = 0, alpha = 1) { g.save(); g.globalAlpha *= alpha; g.translate(x, y); g.rotate(rot); g.imageSmoothingEnabled = true; g.drawImage(ballC, -r, -r, r * 2, r * 2); g.restore(); }
function shot(t, t0, [x0, y0], [x1, y1], [cx, cy], d, r0, r1, c = PAPER) { // ball on a curve with a tapering trail
  const p = prog(t, t0, d); if (p <= 0 || p >= 1) return; const at = q => { const u = 1 - q; return [u * u * x0 + 2 * u * q * cx + q * q * x1, u * u * y0 + 2 * u * q * cy + q * q * y1]; };
  for (let i = 14; i > 0; i--) { const q = p - i * .016; if (q <= 0) continue; const [x, y] = at(q); g.globalAlpha = .5 * (1 - i / 15); g.fillStyle = c; g.beginPath(); g.arc(x, y, lerp(r0, r1, q) * (1 - i / 17), 0, 7); g.fill(); } g.globalAlpha = 1;
  ball(...at(p), lerp(r0, r1, p), t * 14);
}
function batter(x, y, h, c, { flip = 1, rot = 0, edge } = {}) { // silhouette; x, y = middle of the feet
  const s = tone['bat' + c] ||= tint(img.bat, c), w = h * s.width / s.height; g.save(); g.translate(x, y); g.scale(flip, 1); g.rotate(rot); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  if (edge) { const e = tone['bat' + edge] ||= tint(img.bat, edge); for (let a = 0; a < 16; a++) g.drawImage(e, -w * .62 + Math.cos(a * Math.PI / 8) * 7, -h + Math.sin(a * Math.PI / 8) * 7, w, h); }
  g.drawImage(s, -w * .62, -h, w, h); g.restore();
}
function tint(src, c) { const o = layer(src.width, src.height), q = o.getContext('2d'); q.drawImage(src, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = c; q.fillRect(0, 0, o.width, o.height); return o; }
function rays(cx, cy, n, t, c, a = .12) { g.save(); g.globalAlpha = a; g.fillStyle = c; for (let i = 0; i < n; i++) { const q = i / n * Math.PI * 2 + t * .12; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 2400, q, q + Math.PI / n); g.fill(); } g.restore(); }
// Split-flap scoreboard tile: rolls through digits, then lands on ch at time t1.
function flap(ch, x, y, w, h, t, t0, t1, color = PAPER) {
  const step = Math.floor((t - t0) / .075), live = t < t1, c = t < t0 ? '' : live ? String((step * 7 + x) % 10 | 0) : ch, k = live ? ((t - t0) / .075) % 1 : prog(t, t1, .1);
  g.fillStyle = '#15181d'; g.fillRect(x, y, w, h); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); text(c, x + w / 2, y + h * .5 + h * .29, h * .82, { ...ctr, color, alpha: live ? .65 : 1 });
  if (t > t0 && k < 1) { g.fillStyle = 'rgba(243,243,236,.16)'; g.fillRect(x, y + h * k - 10, w, 20); } g.restore();
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y, w, h / 2); g.save(); g.beginPath(); g.rect(x, y, w, h / 2); g.clip(); text(c, x + w / 2, y + h * .5 + h * .29, h * .82, { ...ctr, color, alpha: live ? .65 : .93 }); g.restore(); g.fillStyle = '#000'; g.fillRect(x, y + h / 2 - 3, w, 6);
}
function board(t, t0, runs, balls, tr, tb, c) { // runs land at tr, balls land at tb
  g.fillStyle = '#07090c'; g.fillRect(90, 560, 900, 720); g.strokeStyle = c; g.lineWidth = 6; g.strokeRect(90, 560, 900, 720);
  [...runs].forEach((d, i) => flap(d, 130 + i * 280, 660, 260, 400, t, t0, tr + i * .12, c)); text('RUNS', 400, 1140, 52, { font: 'num', align: 'center' });
  const bw = balls.length > 1 ? 118 : 200; [...balls].forEach((d, i) => flap(d, 820 - bw * balls.length / 2 + i * (bw + 8) - 4, 760, bw, 300, t, t0 + .3, tb + i * .1)); text('BALLS', 820, 1140, 52, { font: 'num', align: 'center' });
  for (let i = 0; i < 18; i++) square(128 + i * 48.5, 1210, 14, (i + Math.floor(t * 8)) % 4 ? '#262b33' : c);
}

const G28 = i => [150 + (i % 7) * 130, 660 + Math.floor(i / 7) * 136]; // the 28-ball grid
const scenes = [
  [0, t => { // Two hundred runs. In fifty-two balls.
    glow('#1a4fb0', 760, 1250, '#03060d'); rays(540, 760, 18, t, PAPER, .05); const n = Math.round(52 * out(prog(t, .9, 1.0))), k = 1.06 - .06 * out(prog(t, 0, .35));
    g.save(); g.translate(540, 790); g.scale(k + t * .008, k + t * .008); g.shadowColor = SKY; g.shadowBlur = 70; text('200', 0, 0, 545, ctr); g.restore();
    shade(1100, 1920, 0, .95); batter(640, 1790, 800, '#03060d', { edge: PAPER, rot: -.03 + .05 * out(prog(t, .1, .5)) });
    shot(t, .12, [430, 1010], [1220, 60], [180, 260], .8, 34, 90); shot(t, 1.24, [430, 1010], [-140, 180], [420, 240], .7, 34, 80);
    if (t > .85) { g.fillStyle = PAPER; g.fillRect(70, 1230, 330, 250); text(String(n), 235, 1395, 190, { font: 'bold', align: 'center', color: INK }); text('BALLS', 235, 1458, 46, { font: 'num', align: 'center', color: INK }); }
    line([['Two', -.1, bb], ['hundred', .21, bb], ['runs', .57, { box: LIME, color: INK }]], 540, 330, 108, t, .42);
    line([['in', 1.11, bb], ['fifty-two', 1.24, { box: SKY }], ['balls', 1.8, bb]], 540, 940, 92, t, .42);
  }],
  [2.5, t => { // He is fifteen years old.
    fill(FLAME); rays(540, 900, 14, t, '#ffd23f', .28); const k = 1.5 - .5 * out(prog(t, 2.6, .35)), u = t - 2.5;
    g.save(); g.translate(540, 1210); g.scale(k + u * .03, k + u * .03); text('15', -20, 0, 1010, { ...ctr, color: INK }); g.restore();
    line([['He', 2.5, bb], ['is', 2.56, bb], ['fifteen', 2.69, wb]], 540, 370, 118, t, .42); line([['years', 3.02, bb], ['old', 3.27, bb]], 540, 1420, 118, t, .42);
  }],
  [4, t => { // His name is Vaibhav Sooryavanshi.
    const u = t - 4; fill(SKY); dots(50, 210, 980, 1500, 70, t); rays(540, 1000, 16, t, PAPER, .08); const z = 1 + u * .02, m = out(prog(t, 4.79, .3));
    line([['His', 4.06, wb], ['name', 4.19, wb], ['is', 4.62, wb]], 540, 340, 96, t, .42);
    if (m) { g.save(); g.beginPath(); g.rect(0, 380, W, 420); g.clip(); text('Vaibhav', 540, 700 + 300 * (1 - m), 285, ctr); g.restore(); }
    batter(585, 1560, 900 * z, NAVY); shot(t, 4.3, [370, 780], [1200, 420], [250, 200], .7, 30, 70);
    const s = out(prog(t, 5.19, .3)); if (s) { g.fillStyle = INK; g.fillRect(0, 1130, W * s, 230); if (s > .5) text('Sooryavanshi', 540, 1292, 166, ctr); tag('India  /  batter  /  aged 15', 1430, t, 5.45, { box: PAPER, color: INK, size: 42 }); }
  }],
  [6.25, t => { // In July, he became the youngest man ever to play for India.
    const u = t - 6.25, p = out(prog(t, 7.85, .9)); fill(INK); pic(tone.night, 1.86 + u * .045, 900, 560, 540, 1150); shade(0, 1000, .95, .1); shade(1350, 1920, 0, .95);
    line([['In', 6.31], ['July', 6.41, { ...it, color: LIME }]], t < 7.29 ? 540 : OFF, 420, 150, t); if (t > 6.6 && t < 7.29) tag('4 July 2026, Manchester', 540, t, 6.6);
    line([['he', 7.29], ['became', 7.38], ['the', 7.77]], 540, 300, 92, t); line([['youngest', 7.85, { ...it, color: LIME }], ['man', 8.32], ['ever', 8.61]], 540, 430, 118, t);
    if (p) { pop(String(Math.round(15 * p)), 540, 960, 520, t, 7.85, {}, 1.15); text('years', 540, 1060, 80, { font: 'serif', align: 'center' }); if (t > 8.4) { g.fillStyle = LIME; g.fillRect(290, 1110, 500, 130); text(Math.round(99 * out(prog(t, 8.4, .6))) + ' days', 540, 1210, 104, { ...ctr, color: INK }); } }
    line([['to', 8.87, wb], ['play', 8.97, wb], ['for', 9.23, wb], ['India', 9.45, { box: SKY }]], 540, 1420, 100, t, .42);
  }],
  [10.25, t => { // Sachin Tendulkar's record. Gone.
    const u = t - 10.25, hit = t >= 11.94; glow(hit ? '#d3410a' : '#2b7de0', 820, 1250); dots(50, 210, 980, 1200, 70, t, PAPER);
    pic(img.sachin, SACHIN[0] * (1 + u * .025), SACHIN[1], SACHIN[2], 540, 480 + 260 * (1 - out(prog(t, 10.25, .4)))); shade(960, 1230, 0, 1); g.fillStyle = 'rgb(3,4,6)'; g.fillRect(0, 1230, W, 690);
    line([['Sachin', 10.31], ["Tendulkar's", 10.71]], 540, 300, 108, t); line([['record', 11.25, { ...it, color: LIME }]], 540, 425, 118, t);
    if (t > 10.7) { const q = out(prog(t, 10.7, .35)); text('16 years, 205 days', 540, 1330, 104 * (.9 + .1 * q), { ...ctr, alpha: hit ? .5 : q }); if (hit) { g.fillStyle = FLAME; g.fillRect(60, 1284, 960 * out(prog(t, 11.94, .18)), 16); } }
    if (!hit) text('his age on debut, 1989', 540, 1420, 44, { font: 'mono', align: 'center', alpha: prog(t, 10.9, .2) }); pop('Gone.', 540, 1500, 190, t, 11.94, { font: 'serif', color: LIME }, 1.6); credit(CREDIT);
  }],
  [12.75, t => { // In November, against the UAE, he hit a hundred in twenty-eight balls.
    fill('#07130d'); const n = Math.floor(28 * prog(t, 13.4, 2.9)), r = Math.min(100, Math.round(100 * n / 28)); glow('#0f6b3c', 900, 1200, '#04110a'); g.strokeStyle = 'rgba(243,243,236,.16)'; g.lineWidth = 5; g.beginPath(); g.ellipse(540, 860, 500, 420, 0, 0, 7); g.stroke();
    line([['In', 12.81], ['November', 12.88, { ...it, color: LIME }]], t < 13.44 ? 540 : OFF, 330, 120, t); line([['against', 13.49], ['the', 13.86], ['UAE', 13.94, { color: LIME }]], t < 14.9 ? 540 : OFF, 330, 120, t); line([['he', 14.94], ['hit', 15.02], ['a', 15.15], ['hundred', 15.18, { ...it, color: LIME }]], 540, 330, 112, t);
    for (let i = 0; i < 28; i++) { const [x, y] = G28(i), q = out(prog(t, 13.4 + i / 28 * 2.9, .22)); g.strokeStyle = 'rgba(243,243,236,.25)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 50, 0, 7); g.stroke(); if (q) ball(x, y, 54 * (1.7 - .7 * q), i * .8 + 2 * (1 - q), q); }
    if (n) text(n + (n === 1 ? ' ball' : ' balls'), 540, 540, 92, { font: 'num', align: 'center', color: PAPER });
    if (t > 15.18) { const k = 1.35 - .35 * out(prog(t, 15.18, .3)); g.save(); g.translate(540, 1010); g.scale(k, k); g.shadowColor = '#04110a'; g.shadowBlur = 60; g.lineJoin = 'round'; setFont('bold', 470); g.textAlign = 'center'; g.strokeStyle = '#04110a'; g.lineWidth = 36; g.strokeText('100', 0, 0); text('100', 0, 0, 470, { ...ctr, color: LIME }); g.restore(); }
    line([['in', 15.67, bb], ['twenty-eight', 15.82, wb], ['balls', 16.33, bb]], 540, 1290, 92, t, .42); tag('Fastest ever in List A cricket', 1410, t, 16.2, { box: LIME, color: INK, size: 46 }); if (t > 16.2) text('List A: top-level one-day games', 540, 1490, 36, { font: 'mono', align: 'center', alpha: .85 });
  }],
  [17.25, t => { // Then two hundred, in fifty-two. The old record? One hundred and three.
    fill('#efeee8'); g.strokeStyle = '#d8d7cf'; g.lineWidth = 2; for (let x = 0; x < W; x += 108) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = (t * 12) % 108; y < H; y += 108) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const ink = { color: INK }, b = t >= 19.05; line([['Then', 17.31, ink], ['two', 17.45, ink], ['hundred', 17.69, { ...it, color: RED }]], b ? OFF : 540, 330, 110, t); line([['in', 18.12, ink], ['fifty-two', 18.25, ink]], b ? OFF : 540, 460, 110, t);
    line([['The', 19.13, ink], ['old', 19.29, ink], ['record?', 19.53, { ...it, color: RED }]], 540, 330, 110, t); line([['One', 20.21, ink], ['hundred', 20.42, ink], ['and', 20.84, ink], ['three', 20.97, ink]], 540, 460, 100, t);
    const bar = (x, v, c, t0, name, d) => { const p = out(prog(t, t0, d)), h = v / 103 * 640 * p, y = 1270 - h; if (!p) return; g.fillStyle = c; g.fillRect(x, y, 350, h); ball(x + 175, y - 56, 54, t * 3 * (1 - p) + v); text(String(Math.round(v * p)), x + 175, Math.max(y + 175, y + 60), 170, { ...ctr }); text(name, x + 175, 1345, 50, { ...ctr, color: INK }); };
    bar(150, 52, FLAME, 17.5, 'Sooryavanshi', 1.1); bar(580, 103, '#3b4048', 19.6, 'Old record', 1.4); g.fillStyle = INK; g.fillRect(90, 1270, 900, 6);
    text('Balls to reach 200, List A cricket', 540, 1440, 40, { font: 'mono', color: '#4b4f51', align: 'center', alpha: prog(t, 17.6, .3) });
  }],
  [21.75, t => { // Twenty-eight of those balls went for six.
    const u = t - 21.75, n = Math.min(28, Math.max(1, Math.round(28 * prog(t, 21.75, 1.5)))), hit = t >= 23.35; fill(INK); pic(tone.dusk, 1.06 + u * .03, 650, 1180, 540, 1240); shade(0, 900, .85, .1); shade(1350, 1920, 0, .85);
    if (hit) { const k = 1.5 - .5 * out(prog(t, 23.35, .3)); g.save(); g.translate(540, 1080); g.scale(k, k); g.shadowColor = '#ff8a00'; g.shadowBlur = 80; text('SIX', 0, 0, 560, { ...ctr, color: '#ffd23f' }); g.restore(); }
    else { pop(String(n), 540, 1030, 600, t, 21.75, {}, 1.2); }
    for (let i = 0; i < 28; i++) { const a = hash(i + 3), dx = (a - .5) * 2; shot(t, 21.8 + i * .055, [540 + dx * 120, 1500], [540 + dx * 1300, -180 + hash(i + 50) * 500], [540 + dx * 260, 150 + hash(i + 9) * 300], .85 + a * .3, 22, 46 + hash(i + 70) * 60, '#ffd23f'); }
    line([['Twenty-eight', 21.81, bb], ['of', 22.3, bb]], 540, 310, 100, t, .42); line([['those', 22.4, bb], ['balls', 22.64, bb]], 540, 435, 100, t, .42); line([['went', 23.04, wb], ['for', 23.22, wb], ['six', 23.35, { box: FLAME }]], 540, 1290, 104, t, .42);
    tag('Most sixes in a List A innings', 1410, t, 23.45, { size: 44 });
  }],
  [24.25, t => { // In December, he captained Bihar.
    const u = t - 24.25, q = out(prog(t, 24.93, .35)); fill('#12224a'); pic(tone.stumps, 1.3 + u * .04, 800, 800, 540, 1000); shade(0, 700, .9, 0); shade(1300, 1920, 0, .85);
    line([['In', 24.31], ['December', 24.38, { ...it, color: '#ffd23f' }]], 540, 370, 128, t);
    if (q) { g.save(); g.translate(540, 860); g.rotate(-.08 * (1 - q)); g.scale(1.6 - .6 * q, 1.6 - .6 * q); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(0, 0, 270, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 240, 0, 7); g.stroke(); text('C', 0, 142, 400, { ...ctr, color: INK }); g.restore(); }
    line([['he', 24.82, wb], ['captained', 24.93, wb], ['Bihar', 25.38, { box: FLAME }]], 540, 1300, 104, t, .42);
  }],
  [26.25, t => { // The youngest captain in men's List A history.
    fill('#ffd23f'); rays(540, 870, 16, t, FLAME, .3); const p = out(prog(t, 26.37, .8)), ink = { color: INK };
    line([['The', 26.29, ink], ['youngest', 26.37, { ...ink, ...it }], ['captain', 26.78, ink]], 540, 350, 102, t); pop(String(Math.round(15 * p)), 540, 960, 640, t, 26.37, { color: INK }, 1.15);
    g.fillStyle = INK; g.fillRect(200, 1030, 680, 160); text('years, ' + Math.round(262 * out(prog(t, 26.8, .8))) + ' days', 540, 1140, 92, ctr);
    line([['in', 27.19, bb], ["men's", 27.3, bb], ['List', 27.69, bb], ['A', 28, bb]], 540, 1330, 96, t, .42); line([['history', 28.15, { box: RED }]], 540, 1465, 104, t);
  }],
  [28.9, t => { // He made a hundred and two, off forty-two balls.
    const u = t - 28.9; glow('#c2410c', 800, 1250, '#160502'); rays(540, 800, 18, t, '#ffd23f', .07); g.save(); g.shadowColor = FLAME; g.shadowBlur = 60; pop(String(Math.round(102 * out(prog(t, 28.95, .9)))), 540, 865, 520, t, 28.9, {}, 1.15); g.restore();
    line([['He', 29], ['made', 29.07], ['a', 29.26]], 540, 300, 96, t); line([['hundred', 29.29, { ...it, color: '#ffd23f' }], ['and', 29.73], ['two', 29.86, { ...it, color: '#ffd23f' }]], 540, 420, 112, t);
    batter(440, 1790, 790, '#160502', { flip: -1, edge: '#ffd23f', rot: .03 - .05 * out(prog(t, 29.2, .4)) }); shot(t, 29.29, [650, 1010], [-160, 700], [300, 760], .6, 34, 90, '#ffd23f'); shot(t, 30.5, [650, 1010], [1240, 640], [900, 1000], .6, 34, 80, '#ffd23f');
    if (t > 30.32) { g.fillStyle = PAPER; g.fillRect(700, 1230, 310, 250); text(String(Math.round(42 * out(prog(t, 30.32, .6)))), 855, 1395, 180, { ...ctr, color: INK }); text('BALLS', 855, 1458, 46, { font: 'num', align: 'center', color: INK }); }
    line([['off', 30.32, bb], ['forty-two', 30.53, { box: RED }], ['balls', 31.1, bb]], 540, 1000, 88, t, .42);
  }],
  [32, t => { // Then, his first home game for India. Twenty-three, off nine balls.
    const u = t - 32; fill(INK); pic(tone.nightBlue, 1.86 + u * .03, 1000, 560, 540, 1150); shade(0, 800, .9, .3); shade(1300, 1920, .1, .9); const two = t >= 34.05;
    line([['Then', 32.06], ['his', 32.24], ['first', 32.41]], two ? OFF : 540, 320, 108, t); line([['home', 32.69, { ...it, color: LIME }], ['game', 32.96], ['for', 33.21], ['India', 33.39]], two ? OFF : 540, 445, 104, t);
    line([['Twenty-three', 34.16, { ...it, color: LIME }]], 540, 320, 120, t); line([['off', 34.79], ['nine', 35.07], ['balls', 35.43]], 540, 445, 108, t);
    board(t, 33, '23', '9', 34.16, 35.07, LIME); tag('Rajkot, 22 December', 1390, t, 32.5, { box: LIME, color: INK, size: 50 });
  }],
  [36.25, t => { // Two nights later? Twenty-six, off eleven.
    const u = t - 36.25, two = t >= 37.2; fill('#0b2b66'); g.fillStyle = SKY; g.fillRect(0, 0, W, H); dots(50, 210, 980, 1500, 70, t); rays(540, 900, 16, t, PAPER, .07);
    line([['Two', 36.31], ['nights', 36.42], ['later?', 36.73, it]], two ? OFF : 540, 400, 124, t); line([['Twenty-six', 37.31, { ...it, color: '#ffd23f' }]], 540, 320, 124, t); line([['off', 37.91], ['eleven', 38.16]], 540, 445, 112, t);
    board(t, 36.4, '26', '11', 37.31, 38.16, '#ffd23f'); tag('Cuttack, 24 December', 1390, t, 36.5, { box: '#ffd23f', color: INK, size: 50 });
  }],
  [39, t => { // Most players wait years for one record.
    fill('#05070a'); crosses(t); const R = [['Youngest man to play', 'for India', SKY], ['Fastest List A 100', '28 balls', LIME], ['Fastest List A 200', '52 balls', FLAME], ['Most sixes, List A innings', '28', '#ffd23f'], ["Youngest men's List A", 'captain', PAPER]];
    line([['Most', 39.06], ['players', 39.26], ['wait', 39.68]], 540, 300, 104, t); line([['years', 39.92, { ...it, color: LIME }], ['for', 40.31], ['one', 40.43], ['record', 40.68]], 540, 425, 108, t);
    R.forEach(([a, b, c], i) => { const t0 = 39.12 + i * .36, p = out(prog(t, t0, .3)); if (!p) return; const y = 520 + i * 192, x = lerp(i % 2 ? 1100 : -1000, 80, p); g.fillStyle = c; g.fillRect(x, y, 920, 172); const ic = c === SKY ? PAPER : INK; text(a, x + 36, y + 70, 54, { font: 'bold', color: ic }); text(b, x + 36, y + 146, 80, { font: 'bold', color: ic }); ball(x + 830, y + 86, 54, i + t); });
  }],
  [41.25, t => { // He is still fifteen.
    fill(FLAME); rays(540, 900, 14, t, '#ffd23f', .28); const k = 1.35 - .35 * out(prog(t, 41.8, .3)), u = t - 41.25;
    line([['He', 41.38, bb], ['is', 41.48, bb], ['still', 41.55, wb]], 540, 370, 118, t, .42); if (t >= 41.78) { g.save(); g.translate(540, 1210); g.scale(k + u * .02, k + u * .02); text('15', -20, 0, 1010, { ...ctr, color: INK }); g.restore(); } else ball(540, 860, 60 + 300 * inout(prog(t, 41.25, .53)), t * 5);
    line([['fifteen', 41.8, bb]], 540, 1420, 124, t);
  }],
];
let SACHIN = [1, 480, 0], CREDIT = 'Blnguyen, CC BY-SA 3.0';
const enter = { 2.5: ['blocks', .2], 4: ['stairs', .4], 6.25: ['threshold', .35], 10.25: ['blocks', .3], 12.75: ['threshold', .35], 17.25: ['blocks', .3], 21.75: ['threshold', .35], 24.25: ['blocks', .3], 26.25: ['blocks', .25], 28.9: ['threshold', .3], 32: ['blocks', .35], 36.25: ['stairs', .4], 39: ['blocks', .3], 41.25: ['blocks', .2] };
const hits = [2.69, 5.19, 11.94, 15.18, 23.35, 34.16, 37.31, 41.8], bright = [2.5, 4, 17.25, 26.25, 36.25, 41.25];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; };
  await Promise.all([...['night', 'dusk', 'stumps'].map(k => get(k, `photos/${k}.jpg`)), ...['bat', 'sachin'].map(k => get(k, `photos/${k}.webp`))]);
  tone.night = duo(img.night, '#020508', '#d8f5ff', 1.6, .14); tone.nightBlue = duo(img.night, '#030816', '#8fb8ff', 1.5, .1); tone.dusk = duo(img.dusk, '#1a0410', '#ffb066', 1.35, 0); tone.stumps = duo(img.stumps, '#0a1638', '#a9c4ff', 1.3, -.02);
  makeBall(); render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
