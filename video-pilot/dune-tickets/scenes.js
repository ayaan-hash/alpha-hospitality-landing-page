// "The $1,000 movie ticket": 45 s vertical Short. Cuts sit on a 120 BPM grid; word times come from words.json.
const DUR = 45, FPS = 24, SAND = '#e8a24c', RUST = '#7a2c0c', GOLD = '#ffc545';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK }, rb = { box: RUST };

// at = [head centre x, y, head width] as fractions of the cut-out's width and height.
const PEOPLE = { chalamet: [.49, .36, .4], zendaya: [.53, .26, .42], momoa: [.48, .235, .38], pattinson: [.52, .36, .56], taylorjoy: [.5, .36, .44], villeneuve: [.42, .28, .42] };
function person(key, hx, hy, hw, { filter, alpha = 1 } = {}) {
  const [fx, fy, fw] = PEOPLE[key], m = img[key], w = hw / fw, h = w * m.height / m.width;
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; if (filter) g.filter = filter; g.drawImage(m, hx - fx * w, hy - fy * h, w, h); g.restore();
}
// Photo placed so that image point (fx, fy) sits at screen point (sx, sy).
function pic(m, scale, fx, fy, sx = 540, sy = 960, filter) {
  g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; if (filter) g.filter = filter; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(3,4,6,${a0})`); r.addColorStop(1, `rgba(3,4,6,${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function glow(c, y = 900, r1 = 1100, edge = INK) { fill(edge); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, edge); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function note(s, y = 1840, o = {}) { const w = measure(s, 26, 'mono'); g.fillStyle = 'rgba(5,7,10,.72)'; g.fillRect(540 - w / 2 - 14, y - 27, w + 28, 38); text(s, 540, y, 26, { font: 'mono', align: 'center', color: '#e8dccb', ...o }); }
function pop(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.18 - .18 * out(prog(t, t0, .35)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 50; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function stamp(s, x, y, size, t, t0, c = RED, a = -.12) { if (t < t0) return; const k = 1.9 - .9 * out(prog(t, t0, .22)), w = measure(s, size, 'bold'); g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); g.fillStyle = c; g.fillRect(-w / 2 - 30, -size * .82, w + 60, size * 1.14); g.strokeStyle = PAPER; g.lineWidth = 6; g.strokeRect(-w / 2 - 18, -size * .82 + 12, w + 36, size * 1.14 - 24); text(s, 0, size * .06, size, { font: 'bold', align: 'center' }); g.restore(); }
// A drawn ticket, w units wide, centred on (x, y).
function ticket(x, y, k, a, price) {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 40; g.shadowOffsetY = 18; g.fillStyle = PAPER; g.beginPath(); g.moveTo(-400, -150); g.lineTo(400, -150);
  for (let i = 0; i < 10; i++) g.arc(400, -135 + i * 30, 9, -Math.PI / 2, Math.PI / 2, true); g.lineTo(400, 150); g.lineTo(-400, 150); for (let i = 0; i < 10; i++) g.arc(-400, 135 - i * 30, 9, Math.PI / 2, -Math.PI / 2, true); g.closePath(); g.fill(); g.shadowColor = 'transparent';
  g.fillStyle = RUST; g.fillRect(-370, -124, 500, 74); text('ADMIT ONE', -350, -70, 54, { font: 'bold' }); text('Dune: Part Three', -368, 10, 60, { font: 'bold', color: INK }); text('IMAX 70mm film', -368, 66, 40, { font: 'mono', color: RUST }); text('Opening night', -368, 116, 34, { font: 'mono', color: '#5b5f60' });
  g.strokeStyle = '#9a9a92'; g.lineWidth = 4; g.setLineDash([12, 12]); g.beginPath(); g.moveTo(165, -140); g.lineTo(165, 140); g.stroke(); g.setLineDash([]);
  if (price) { g.save(); g.translate(282, 0); g.rotate(-Math.PI / 2); text(price, 0, 28, 66, { font: 'bold', align: 'center', color: RUST }); g.restore(); }
  else for (let i = 0, yy = -118; yy < 112; i++) { const h = 4 + Math.floor(hash(i + 5) * 4) * 4; g.fillStyle = INK; g.fillRect(205, yy, 150, h); yy += h + 5 + hash(i + 50) * 7; }
  g.restore();
}
// A film frame drawn to scale (width x height in millimetres), holes along the long edges.
function filmFrame(x, y, w, h, k, holes, p, upright) {
  const a = w * k * p, b = h * k * p, e = 5.2 * k * p, ex = upright ? e : 10, ey = upright ? 10 : e; g.fillStyle = '#0b0a09'; g.fillRect(x - a / 2 - ex, y - b / 2 - ey, a + ex * 2, b + ey * 2); g.save(); g.beginPath(); g.rect(x - a / 2, y - b / 2, a, b); g.clip(); const m = tone.dune, s = Math.max(a / 1000, b / 640); g.drawImage(m, 905 - a / s / 2, 800 - b / s / 2, a / s, b / s, x - a / 2, y - b / 2, a, b); g.restore();
  g.fillStyle = PAPER; const z = (upright ? b : a) / holes; for (let i = 0; i < holes; i++) for (const q of [-1, 1]) upright ? g.fillRect(x + q * (a / 2 + e * .5) - e * .28, y - b / 2 + z * (i + .28), e * .56, z * .44) : g.fillRect(x - a / 2 + z * (i + .28), y + q * (b / 2 + e * .5) - e * .28, z * .44, e * .56);
}
function sands(t, z = 1.24) { fill('#e8b36a'); pic(tone.dune, z, 905, 830, 520, 1010); }
function hook(t, u, ask) { // shared by the first and last scene, so the Short loops
  glow('#d9782a', 760, 1250, '#3a1404'); pop(ask ? '$1,000?' : '$1,000', 540, 670, ask ? 300 : 340, t, ask ? 43.45 : t < .72 ? -1 : .72, { color: '#fff1d6', glow: GOLD });
  person('chalamet', 560, 1010, 400 + u * 10); shade(1500, 1920, 0, .85); ticket(540, 1400 + 160 * (1 - out(prog(u, 0, .35))) * (ask ? 1 : 0), .98 + u * .006, -.07);
}

const scenes = [
  [0, t => { // Someone paid a thousand dollars. For one movie ticket.
    hook(t, t, false);
    line([['Someone', -.1, bb], ['paid', .41, bb]], 540, 330, 104, t, .42); stamp('SOLD', 790, 1300, 110, t, 1.25);
    line([['for', 1.99, wb], ['one', 2.15, wb], ['movie', 2.41, wb], ['ticket', 2.77, wb]], 540, 1660, 88, t, .42);
    if (t > 1.5) note('$999.99 on eBay, reported by Fast Company', 1770);
  }],
  [3.5, t => { // And the movie was still eight months away.
    const u = t - 3.5; glow('#33261a', 900, 1000); dots(50, 210, 980, 1500, 70, t, SAND);
    pop('8', 540, 1130, 900, t, 4.58, { color: SAND, glow: '#b3480c' }); line([['months', 4.76, { font: 'serif', k: 1.3 }], ['away', 5.08]], 540, 1270, 130, t);
    line([['And', 3.56], ['the', 3.65], ['movie', 3.71], ['was', 4.0], ['still', 4.14, it]], 540, 330, 92, t);
    ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].forEach((m, i) => { const on = t > 3.7 + i * .16; g.fillStyle = on ? (i === 8 ? RED : RUST) : 'rgba(243,243,236,.1)'; g.fillRect(54 + i * 109, 1390, 100, 100); text(m, 104 + i * 109, 1454, 38, { font: 'bold', align: 'center', alpha: on ? 1 : .4 }); });
  }],
  [5.75, t => { // The movie? Dune, Part Three.
    const u = t - 5.75, r = d => 420 * (1 - out(prog(u, d, .4))); sands(t, 1.24 + u * .03); line([['The', 5.81, bb], ['movie?', 5.87, bb]], 540, 300, 92, t, .42);
    pop('DUNE', 540, 690, 400, t, 6.4, { color: RUST }); line([['Part', 6.74, { font: 'serif', color: RUST }], ['Three', 7.0, { font: 'serif', color: RUST }]], 540, 830, 150, t, .28);
    person('taylorjoy', 190, 1090 + r(.2), 215); person('momoa', 890, 1060 + r(.15), 230); person('pattinson', 285, 1330 + r(.1), 250); person('zendaya', 795, 1320 + r(.05), 235); person('chalamet', 540, 1390 + r(0), 270);
    { const q = g.createLinearGradient(0, 1500, 0, 1720); q.addColorStop(0, 'rgba(58,20,4,0)'); q.addColorStop(1, 'rgba(58,20,4,1)'); g.fillStyle = q; g.fillRect(0, 1500, W, 420); } note('Photos: Gage Skidmore, Harald Krichel, CC BY-SA');
  }],
  [7.75, t => { // But this ticket was for real IMAX film.
    const u = t - 7.75; fill(INK); pic(img.reels, 2.05 + u * .04, 420, 480, 540, 960, 'brightness(.55) saturate(1.2)'); shade(0, 700, .9, .2); shade(1300, 1920, 0, .95);
    line([['But', 7.81], ['this', 7.91], ['ticket', 8.1], ['was', 8.45]], 540, 300, 92, t); line([['for', 8.67], ['real', 8.8, { ...it, color: GOLD }], ['IMAX', 9.36, { font: 'bold', color: GOLD }], ['film', 10.07, { font: 'bold', color: GOLD }]], 540, 425, 110, t);
    const p = out(prog(t, 8.2, .35)), q = out(prog(t, 9.36, .4)); if (p) { filmFrame(540, 590, 22, 16, 11.5, 4, p, true); text('Normal film, 35mm', 540, 745, 40, { font: 'mono', align: 'center', alpha: p }); }
    if (q) { filmFrame(540, 1130, 70, 48.5, 11.5, 15, q); text('IMAX film, 70mm', 540, 1535, 48, { font: 'mono', align: 'center', alpha: q, color: GOLD }); } if (u < 1.6) note('IMAX film reels. Photo: WMrapids, CC0');
  }],
  [10.75, t => { // And only forty-one theaters on Earth could show it.
    fill('#0a0c0f'); line([['And', 10.89], ['only', 11.02, it]], 540, 280, 100, t); pop('41', 540, 660, 400, t, 11.32, { color: GOLD, glow: '#ff9d2e' });
    const n = 2000 * out(prog(t, 10.75, .7)), lit = 41 * prog(t, 11.3, .9); for (let i = 0; i < n; i++) { g.fillStyle = 'rgba(243,243,236,.2)'; g.fillRect(115 + i % 50 * 17, 740 + Math.floor(i / 50) * 16, 9, 9); }
    for (let i = 0; i < lit; i++) { const k = Math.floor(hash(i * 3.7 + 1) * 2000), s = 17 + 4 * Math.sin(t * 6 + i); g.save(); g.shadowColor = '#ff9d2e'; g.shadowBlur = 24; square(119.5 + k % 50 * 17, 744.5 + Math.floor(k / 50) * 16, s, GOLD); g.restore(); }
    line([['theaters', 11.98, wb], ['on', 12.52, wb], ['Earth', 12.64, wb]], 540, 1490, 92, t, .42); line([['could', 12.95], ['show', 13.13], ['it', 13.45]], 540, 1610, 76, t);
    if (t > 11.6) note('Out of about 2,000 IMAX theaters worldwide', 1720);
  }],
  [14, t => { // Nobody makes these projectors anymore.
    const u = t - 14, z = 1.95 + u * .06; fill(INK); pic(img.projector, z, 440, 610, 540, 1010, 'brightness(1.05) contrast(1.1)'); shade(0, 620, .95, 0); shade(1350, 1920, 0, .95);
    line([['Nobody', 14.06], ['makes', 14.5]], 540, 330, 116, t); line([['these', 14.81], ['projectors', 15.03, it]], 540, 460, 104, t); frame(150, 560, 760, 800, out(prog(t, 14.8, .5)), GOLD);
    stamp('anymore', 540, 1490, 116, t, 15.6); note('A real IMAX film projector. Photo: DiscoA340, CC0');
  }],
  [16.5, t => { // So IMAX finds old ones, and rebuilds them.
    const b = t >= 18.5, u = t - (b ? 18.5 : 16.5); fill(INK); b ? pic(img.threading, 1.32 + u * .05, 640, 760, 540, 960, 'brightness(1.35) contrast(1.05)') : pic(img.gt, 1.22 + u * .04, 720, 900, 540, 1000, 'contrast(1.05)'); shade(0, 620, .92, 0); shade(1250, 1920, 0, .95);
    line([['So', 16.52], ['IMAX', 16.69, { font: 'bold', color: '#7cc4ff' }], ['finds', 17.44]], 540, 330, 104, t); line([['old', 17.85, it], ['ones', 18.18]], 540, 460, 116, t); line([['and', 18.51, wb], ['rebuilds', 18.64, { box: BLUE }], ['them', 19.16, wb]], 540, 1470, 96, t, .42);
    note(b ? 'Film running through one. Photo: DiscoA340, CC0' : 'Photo: William Hook, CC BY-SA 2.0');
  }],
  [19.75, t => { // In April, they released one show a night. Gone, in minutes.
    glow('#16324a', 900, 1100); line([['In', 19.81], ['April,', 19.91, { ...it, color: '#7cc4ff' }], ['they', 20.33], ['released', 20.44]], 540, 310, 88, t); line([['one', 20.84, wb], ['show', 21.04, wb], ['a', 21.33, wb], ['night', 21.36, wb]], 540, 440, 88, t, .42);
    g.save(); g.shadowColor = '#7cc4ff'; g.shadowBlur = 40; g.strokeStyle = PAPER; g.lineWidth = 12; g.beginPath(); g.moveTo(130, 610); g.quadraticCurveTo(540, 520, 950, 610); g.stroke(); g.restore(); text('SCREEN', 540, 640, 32, { font: 'mono', align: 'center', color: '#a9c7dd' });
    const p = prog(t, 21.45, 1.15); let sold = 0; for (let r = 0; r < 12; r++) for (let c = 0; c < 16; c++) { if (c === 7.5) continue; const i = r * 16 + c, on = hash(i + 3) < p * 1.02; sold += on; const x = 118 + c * 53 + (c > 7 ? 34 : 0), y = 700 + r * 53; g.fillStyle = on ? RED : '#2f9e6a'; g.beginPath(); g.roundRect(x, y, 40, 38, [12, 12, 5, 5]); g.fill(); }
    text(192 - sold + ' seats left', 540, 1400, 54, { font: 'num', align: 'center', color: sold > 150 ? '#ff8b84' : '#9fe3c1' });
    pop('Gone', 540, 1080, 340, t, 22.03, { font: 'serif', glow: INK }); line([['in', 22.45, { box: RED }], ['minutes', 22.6, { box: RED }]], 540, 1500, 96, t, .42); note('Illustration', 1610);
  }],
  [23.5, t => { // One pair was listed for forty-five hundred dollars.
    const u = t - 23.5; fill(INK); pic(img.ticket, 2.15 + u * .04, 860, 520, 560, 1150, 'brightness(.8)'); shade(0, 900, .96, .1); shade(1300, 1920, 0, .95);
    line([['One', 23.56], ['pair', 23.78, it], ['was', 24.03], ['listed', 24.23], ['for', 24.63]], 540, 330, 92, t); pop('$' + Math.round(4500 * out(prog(t, 24.7, 1))).toLocaleString('en-US'), 540, 640, 330, t, 24.75, { color: '#fff1d6', glow: '#ff5a3c' });
    ticket(500, 1400 + 700 * (1 - out(prog(t, 23.7, .4))), .82, .06, '$2,250'); ticket(570, 1330 + 700 * (1 - out(prog(t, 23.55, .4))), .82, -.08, '$2,250'); if (t > 25.2) note('Asking price on eBay, reported by MovieWeb', 1640);
  }],
  [26.75, t => { // By December, theaters were adding shows overnight. And most sold out.
    const u = t - 26.75, m = Math.floor(210 * inout(prog(t, 27.2, 2.4))), late = t >= 29.8; fill('#050a18'); pic(tone.cinema, 1.9 + u * .03, 880, 500, 540, 1080); shade(0, 900, .9, .25); shade(1350, 1920, 0, .9);
    line([['By', 26.81], ['December,', 26.91, it]], 540, 310, 100, t); line([['theaters', 27.43], ['were', 28.01], ['adding', 28.15], ['shows', 28.49]], 540, 430, 80, t); pop(`${Math.floor(m / 60) || 12}:${String(m % 60).padStart(2, '0')}`, 540, 770, 250, t, 27.2, { font: 'num', color: '#bcd4ff', glow: '#3b6dff' }); text('a.m.', 540, 880, 72, { font: 'serif', align: 'center', color: '#bcd4ff', alpha: prog(t, 27.2, .2) });
    line([['overnight', 28.93, { box: BLUE }]], 540, 1040, 110, t); if (late) line([['And', 29.82, wb], ['most', 29.95, wb]], 540, 1270, 92, t, .42); stamp('SOLD OUT', 540, 1450, 150, t, 30.21, RED, -.07); if (t > 28.9) note('70mm IMAX shows, opening weekend. Source: IMAX', 1640);
  }],
  [31.25, t => { // The result? Fifty-nine million dollars.
    glow('#ffcf63', 700, 1300, '#a85a08'); line([['The', 31.31, bb], ['result?', 31.37, bb]], 540, 310, 96, t, .42); pop('$59M', 540, 730, 390, t, 32.1, { color: RUST });
    person('villeneuve', 500, 1080 + 500 * (1 - out(prog(t, 31.3, .5))), 390 + (t - 31.25) * 9); shade(1480, 1920, 0, .85); if (t > 31.9) { g.fillStyle = 'rgba(5,7,10,.85)'; g.fillRect(214, 1500, 652, 116); text('Denis Villeneuve', 540, 1552, 52, { font: 'bold', align: 'center' }); text('Director', 540, 1598, 34, { font: 'mono', align: 'center', color: GOLD }); } note('Photo: Gage Skidmore, CC BY-SA 3.0');
  }],
  [34, t => { // IMAX's biggest global opening ever, outside China.
    const u = t - 34, r = d => 500 * (1 - out(prog(u, d, .45))); glow('#0fa37f', 760, 1250, '#02231b'); line([["IMAX's", 34.1, { font: 'bold' }]], 540, 300, 104, t); pop('BIGGEST', 540, 530, 240, t, 34.85, { color: '#eafff7' }); line([['global', 35.26, it], ['opening', 35.78, it]], 540, 690, 128, t); pop('EVER', 540, 1000, 350, t, 36.18, { color: GOLD, glow: '#02231b' });
    person('zendaya', 300, 1190 + r(0), 290 + u * 6); person('chalamet', 770, 1200 + r(.1), 300 + u * 6); shade(1500, 1920, 0, .9); line([['outside', 36.69, bb], ['China', 37.16, bb]], 540, 1560, 80, t, .42); note('Opening weekend, from IMAX. Photos: G. Skidmore, H. Krichel', 1840);
  }],
  [38.25, t => { // They didn't just sell a movie. They sold a seat almost nobody could get.
    const u = t - 38.25; fill(INK); pic(img.cinema, 1.86 + u * .04, 850, 560, 540, 1130, 'contrast(1.1)'); shade(0, 1000, .97, .15); shade(1500, 1920, 0, .95);
    const soft = (words, y, size, dim) => { const m = words.map(([s, , o = {}]) => measure(s, size * (o.k || 1), o.font)); let x = 540 - (m.reduce((a, b) => a + b) + size * .28 * (words.length - 1)) / 2;
      words.forEach(([s, t0, o = {}], i) => { const p = prog(t, t0, .25); if (p) text(s, x, y, size * (o.k || 1), { font: o.font, color: o.color, blur: (1 - p) * 14, alpha: p * dim }); x += m[i] + size * .28; }); }, d = 1 - .55 * prog(t, 39.8, .3), hi = { font: 'serif', k: 1.35, color: GOLD };
    soft([['They', 38.31], ["didn't", 38.39], ['just', 38.55]], 340, 96, d); soft([['sell', 38.77], ['a', 38.98], ['movie.', 39.01]], 455, 96, d); soft([['They', 39.81], ['sold', 39.91], ['a', 40.26], ['seat', 40.3, hi]], 640, 108, 1); soft([['almost', 40.65], ['nobody', 41.09, hi]], 780, 108, 1); soft([['could', 41.63], ['get.', 41.79]], 910, 108, 1);
  }],
  [42.5, t => { // So. Would you pay a thousand dollars?
    hook(t, t - 42.5, true); line([['So.', 42.56, bb]], t < 42.77 ? 540 : -2000, 330, 104, t, .42); line([['Would', 42.79, bb], ['you', 43.03, bb], ['pay', 43.13, bb]], 540, 330, 104, t, .42); if (t > 43.9) line([['Tell', 44.0, wb], ['me', 44.05, wb], ['below', 44.1, wb]], 540, 1660, 80, t, .42);
  }],
];
const enter = { 3.5: ['blocks', .25], 5.75: ['threshold', .3], 7.75: ['stairs', .45], 10.75: ['blocks', .25], 14: ['threshold', .3], 16.5: ['blocks', .25], 19.75: ['blocks', .3], 23.5: ['stairs', .45], 26.75: ['threshold', .35], 31.25: ['blocks', .25], 34: ['blocks', .25], 38.25: ['threshold', .4], 42.5: ['blocks', .25] };
const hits = [.72, 1.25, 4.58, 11.32, 15.6, 22.03, 30.21, 32.1], bright = [5.75, 31.25];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; };
  await Promise.all(['dune', 'reels', 'gt', 'threading', 'projector', 'ticket', 'cinema'].map(k => get(k, `photos/${k}.jpg`)).concat(Object.keys(PEOPLE).map(k => get(k, `photos/${k}.webp`))));
  tone.dune = duo(img.dune, '#4a1604', '#ffd394', 1.5, -.08);
  tone.cinema = duo(img.cinema, '#050a18', '#9dbcff', 1.4, .12); render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
