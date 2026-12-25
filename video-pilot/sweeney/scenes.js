// "$2M to $7.5M": 30 s vertical Short. Paper stickers, price tags and ticket stubs. Words sit on the recorded voice (words.json).
// The first frame is the thumbnail. Key text stays between y = 200 and y = 1520.
const DUR = 30, FPS = 24, CHERRY = '#d0103c', WINE = '#3b0617', BUTTER = '#ffd45c', SKY = '#8fc8ff', CREAM = '#fff6e2';
const A = layer(), B = layer(), img = {}, tone = {}, OFF = -3000;
const ink = { color: INK }, cb = { box: CREAM, color: INK }, ib = { box: INK, color: CREAM }, rb = { box: CHERRY, color: CREAM };

function pic(m, scale, fx, fy, sx = 540, sy = 960) { g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore(); }
function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0); const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function rays(t, base, light, cy = 900) { fill(base); g.fillStyle = light; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832 + t * .06; g.beginPath(); g.moveTo(540, cy); g.arc(540, cy, 1700, a, a + .224); g.fill(); } }
function shadow(fn, c = 'rgba(20,0,8,.4)', b = 40, y = 16) { g.save(); g.shadowColor = c; g.shadowBlur = b; g.shadowOffsetY = y; fn(); g.restore(); }
const sticker = (k, scale, fx, fy, sx, sy) => shadow(() => pic(img[k], scale, fx, fy, sx, sy)); // image point (fx, fy) lands on (sx, sy)
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 33 : 24, { font: 'mono', align: 'center', alpha: y < 1800 ? .95 : .75, color: CREAM, ...o }); }
function label(s, x, y, size, box, color, rot = 0) { const w = measure(s, size, 'bold'); g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = box; g.beginPath(); g.roundRect(-w / 2 - size * .35, -size * .92, w + size * .7, size * 1.3, size * .16); g.fill(); text(s, 0, 0, size, { font: 'bold', color, align: 'center' }); g.restore(); }
function arrow(x, y, l, w, c, p = 1) { const e = x + l * p, h = w * 1.9; g.fillStyle = c; g.fillRect(x, y - w / 2, Math.max(0, l * p - h * .8), w); g.beginPath(); g.moveTo(e, y); g.lineTo(e - h, y - h * .82); g.lineTo(e - h, y + h * .82); g.fill(); } // drawn, so it never depends on the font
function big(s, x, y, size, o = {}) { text(s, x, y, size, { font: 'bold', align: 'center', ...o }); }
function pop(t, t0, x, y, fn, d = .32) { if (t < t0) return; const p = prog(t, t0, d), k = .55 + .45 * (1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2); g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
function check(x, y, s, p, c) { stroke([[x - s, y], [x - s * .3, y + s * .7], [x + s, y - s * .8]], p, c, s * .36); }

// Ticket stub: notched sides and a dotted tear line. part < 1 tears off the right-hand share.
function ticket(x, y, w, h, c, s, { size = h * .5, part = 1, edge = INK } = {}) {
  const r = h * .13, b = new Path2D(); b.moveTo(x, y); b.lineTo(x + w, y); b.lineTo(x + w, y + h / 2 - r); b.arc(x + w, y + h / 2, r, -Math.PI / 2, Math.PI / 2, true); b.lineTo(x + w, y + h); b.lineTo(x, y + h); b.lineTo(x, y + h / 2 + r); b.arc(x, y + h / 2, r, Math.PI / 2, -Math.PI / 2, true); b.closePath();
  g.save(); if (part < 1) { g.beginPath(); g.rect(x - 2, y - 2, w * part + 2, h + 4); g.clip(); } g.fillStyle = c; g.fill(b); g.strokeStyle = edge; g.globalAlpha = .45; g.lineWidth = 3; g.setLineDash([7, 8]); g.beginPath(); g.moveTo(x + w * .8, y + 8); g.lineTo(x + w * .8, y + h - 8); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
  if (s) text(s, x + w * .42, y + h / 2 + size * .36, size, { font: 'bold', align: 'center', color: edge }); g.restore();
}
// Price tag swinging on a string from (ax, ay).
function priceTag(ax, ay, len, w, h, s, size, t, t0, { c = CREAM, color = INK, drop = 1 } = {}) {
  const u = t - t0; if (u < 0) return; const a = .3 * Math.exp(-u * 1.7) * Math.cos(u * 6.5), k = drop ? out(prog(t, t0, .28)) : 1;
  g.save(); g.translate(ax, ay - 900 * (1 - k)); g.rotate(a); g.strokeStyle = CREAM; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, len + 40); g.stroke(); g.fillStyle = BUTTER; g.beginPath(); g.arc(0, 0, 14, 0, 7); g.fill();
  shadow(() => { g.fillStyle = c; g.beginPath(); g.moveTo(-w * .22, len); g.lineTo(w * .22, len); g.lineTo(w / 2, len + h * .3); g.lineTo(w / 2, len + h); g.lineTo(-w / 2, len + h); g.lineTo(-w / 2, len + h * .3); g.closePath(); g.fill(); });
  g.fillStyle = CHERRY; g.beginPath(); g.arc(0, len + 42, 17, 0, 7); g.fill(); text(s, 0, len + h * .66 + size * .3, size, { font: 'bold', align: 'center', color }); g.restore();
}
function cover(t, a, b, zoom, u) { // opening frame; the last scene echoes it so the video loops
  rays(t, CHERRY, '#dd2350', 1000); big(a, 0, 0, 1, { alpha: 0 });
  const w = measure(a, 180, 'bold'); text(a, 64, 346, 180, { font: 'bold' }); arrow(64 + w + 34, 284, 170, 38, BUTTER);
  g.save(); g.translate(540, 690); g.scale(zoom, zoom); shadow(() => big(b, -8, 0, b.length > 4 ? 392 : 400, { color: BUTTER }), 'rgba(60,0,18,.55)', 30, 10); g.restore();
  sticker('t01', .93 * (1 + u * .008), 832, 550, 650, 1138);
}

const scenes = [
  [0, t => { // Sydney Sweeney's movie pay reportedly
    cover(t, '$2M', '$7.5M', 1, t); label('reported', 858, 312, 74, CREAM, CHERRY, -.05);
    line([['Sydney', -1, ib], ["Sweeney's", -1, ib]], t < .83 ? 540 : OFF, 1500, 108, t, .42); line([['movie', .83, ib], ['pay', 1.18, ib]], t >= .83 && t < 1.41 ? 540 : OFF, 1500, 120, t, .42); line([['reportedly', 1.41, ib]], t >= 1.41 ? 540 : OFF, 1500, 120, t);
  }],
  [2.04, t => { // almost quadrupled.
    const u = t - 2.04; rays(-t, BUTTER, '#ffdf83', 900); pop(t, 2.04, 540, 610, () => big('3.75×', 0, 0, 400, { color: CHERRY }), .25);
    sticker('t02', 1.2 + u * .02, 518, 695, 540, 1362); g.fillStyle = CHERRY; g.fillRect(0, 1350, W, 570); for (let i = 0; i < 28; i++) { g.beginPath(); g.arc(20 + i * 40, 1350, 14, 0, 7); g.fill(); }
    line([['almost', 2.04], ['quadrupled', 2.46, { font: 'serif', k: 1.25, color: BUTTER }]], 540, 1500, 112, t, .28); note('$2M to $7.5M, reported upfront fees', 1590);
  }],
  [3.7, t => { // After one surprise hit.
    const u = t - 3.7; fill(WINE); pic(tone.cinema, 1.95 + u * .03, 700, 430, 540, 900); const a = out(prog(t, 3.7, .35));
    g.save(); g.translate(540, 900 + 500 * (1 - a)); g.rotate(-.045 + u * .012); shadow(() => { g.fillStyle = CREAM; g.fillRect(-352, -440, 704, 940); }, 'rgba(0,0,0,.6)', 60, 24); g.beginPath(); g.rect(-316, -404, 632, 790); g.clip(); pic(img.t04, .98 + u * .02, 390, 440, 0, 0); g.restore();
    line([['After', 3.7], ['one', 3.99], ['surprise', 4.24, { ...it, color: BUTTER }]], 540, 345, 122, t, .28); pop(t, 4.83, 540, 1400, () => label('hit', 0, 60, 230, CHERRY, CREAM, -.05), .22); note('Photo: Jay Dixit, CC BY-SA 4.0');
  }],
  [5.5, t => { // For Anyone But You, she reportedly got two million dollars up front.
    const u = t - 5.5; rays(t, SKY, '#a5d3ff', 900); line([['For', 5.5, ink]], 540, 290, 100, t); line([['Anyone', 5.69, { font: 'serif', color: CHERRY }], ['But', 6.13, { font: 'serif', color: CHERRY }], ['You', 6.29, { font: 'serif', color: CHERRY }]], 540, 445, 168, t, .2);
    sticker('b23', 1.0 + u * .012, 521, 755, 540, 1192); g.fillStyle = CREAM; g.fillRect(0, 1180, W, 740); for (let i = 0; i < 28; i++) { g.beginPath(); g.arc(20 + i * 40, 1180, 14, 0, 7); g.fill(); }
    if (t < 6.95) big('Rom-com, 2023', 540, 1360, 112, { color: INK });
    line([['she', 6.95, ink], ['reportedly', 7.12, ink], ['got', 7.7, ink]], t < 7.96 ? 540 : OFF, 1360, 112, t);
    if (t >= 7.96) { pop(t, 7.96, 540, 1318, () => ticketless('$2M', '#fff')); line([['up', 9.07, rb], ['front', 9.2, rb]], 540, 1535, 96, t, .42); }
    if (t > 7.1) note('Source: The Hollywood Reporter, Oct 2024', 1630, ink); if (t > 9.2) note('Plus a reported cut of profits, in the millions', 1682, ink); note('Berlin, 2023. Photo: Elena Ternovaja, CC BY-SA 3.0', 1840, ink);
  }],
  [10, t => { // The movie cost about twenty-five million.
    const u = t - 10; fill(INK); pic(img.cinema, 2.06 + u * .05, 712, 425, 540, 880); const r = g.createLinearGradient(0, 0, 0, 560); r.addColorStop(0, 'rgba(5,7,10,.9)'); r.addColorStop(1, 'rgba(5,7,10,0)'); g.fillStyle = r; g.fillRect(0, 0, W, 560); g.fillStyle = 'rgba(5,7,10,.55)'; g.fillRect(0, 1200, W, 720);
    line([['The', 10], ['movie', 10.12], ['cost', 10.43], ['about', 10.86]], 540, 345, 104, t);
    pop(t, t < 11.16 ? 9.6 : 11.16, 540, 900, () => { g.rotate(-.05); shadow(() => ticket(-430, -190, 860, 380, BUTTER, t < 11.16 ? '$ ?' : '$25M', { size: 270 }), 'rgba(0,0,0,.6)', 60, 24); }); line([['million', 11.81, { font: 'serif', k: 1.4 }]], 540, 1330, 130, t); if (t > 11.2) note('Anyone But You, production budget', 1450); note('Stock photo');
  }],
  [12.68, t => { // And sold about two hundred and twenty million in tickets.
    fill(WINE); pic(tone.seats, 2.1, 700, 470, 540, 960); line([['And', 12.68], ['sold', 12.81], ['about', 13.15]], 540, 320, 118, t);
    const n = 220 * out(prog(t, 13.48, 1.1)); if (t >= 13.48) shadow(() => big('$' + Math.round(n) + 'M', 540, 625, 330, { color: BUTTER }), 'rgba(0,0,0,.5)');
    for (let i = 0; i < 9; i++) { const s = i ? 13.48 + i * .13 : 12.4, c = i % 3, y = 720 + (i / 3 | 0) * 188, part = i === 8 ? .8 : 1; pop(t, s, 215 + c * 325, y + 80, () => ticket(-150, -80, 300, 160, i ? CREAM : BUTTER, '$25M', { size: 78, part })); }
    line([['in', 14.94, rb], ['tickets', 15.08, rb]], 540, 1405, 112, t, .42); if (t > 13.5) note('Worldwide ticket sales. Not her pay.', 1500, { alpha: 1 }); note('Stock photo');
  }],
  [16, t => { // So for The Housemaid, her fee went up.
    const u = t - 16; rays(-t, WINE, '#4b0a20', 900); line([['So', 16], ['for', 16.19]], 540, 290, 100, t); line([['The', 16.31, { font: 'serif', color: BUTTER }], ['Housemaid', 16.4, { font: 'serif', color: BUTTER }]], 540, 455, 168, t, .2);
    sticker('t06', .84 + u * .012, 620, 500, 660, 890); priceTag(225, 560, 60, 330, 300, '$2M', 150, t, 16.25);
    line([['her', 17.02, cb], ['fee', 17.12, cb], ['went', 17.35, cb], ['up', 17.55, rb]], 540, 1500, 116, t, .42); note('Photo: Jay Dixit, CC BY-SA 4.0', 1840, ink);
  }],
  [18.15, t => { // To a reported seven and a half million.
    const u = t - 18.15; rays(t, BUTTER, '#ffdf83', 900); line([['To', 18.15, ink], ['a', 18.35, ink], ['reported', 18.38, { color: CHERRY }]], 540, 315, 118, t);
    const v = lerp(2, 7.5, inout(prog(t, 18.25, .85))); big('$' + v.toFixed(1) + 'M', 540, 685, 365, { color: CHERRY }); sticker('t07', .7 + u * .012, 660, 560, 540, 1000);
    line([['million', 19.7, { ...rb, font: 'bold' }]], 540, 1500, 124, t); g.fillStyle = CREAM; if (t > 18.5) { g.fillRect(90, 1550, 900, 62); note('Source: The Hollywood Reporter, Oct 2024', 1592, ink); } note('Photo: Jay Dixit, CC BY-SA 4.0', 1840, ink);
  }],
  [20.5, t => { // And that one sold even more. Four hundred million.
    const u = t - 20.5, base = 1420; rays(-t, SKY, '#a5d3ff', 1100); line([['And', 20.5, ink], ['that', 20.65, ink], ['one', 20.81, ink]], 540, 310, 112, t); line([['sold', 20.94, ink], ['even', 21.33, ink], ['more', 21.62, { ...it, color: CHERRY }]], 540, 440, 118, t);
    sticker('t05', .98 + u * .012, 585, 775, 800, base + 8); g.fillStyle = INK; g.fillRect(0, base, W, 500);
    const stack = (x, n, c, t0, d) => { for (let i = 0; i < Math.ceil(n); i++) { const s = t0 + i * d / n, p = out(prog(t, s, .16)); if (p) { g.globalAlpha = p; const h = 36 * Math.min(1, n - i); ticket(x, base - i * 40 - h - 4 - 60 * (1 - p), 210, h, c, ''); g.globalAlpha = 1; } } };
    stack(50, 8.8, CREAM, 20.5, .5); stack(290, 16, CHERRY, 20.95, 1.3); if (t > 20.95) big('$220M', 155, base - 385, 70, { color: INK });
    if (t >= 22.3) pop(t, 22.3, 560, 700, () => shadow(() => big('$400M', 0, 0, 250, { color: CHERRY }), 'rgba(255,255,255,.5)', 30, 0), .25);
    text('Anyone', 155, base + 58, 42, { font: 'bold', align: 'center' }); text('But You', 155, base + 104, 42, { font: 'bold', align: 'center' }); text('The', 395, base + 58, 42, { font: 'bold', align: 'center' }); text('Housemaid', 395, base + 104, 42, { font: 'bold', align: 'center' });
    line([['million', 22.98, { font: 'serif', k: 1.3, color: BUTTER }]], 790, base + 105, 100, t); note('Worldwide ticket sales, rounded. Not her pay.', 1615); note('Photo: Jay Dixit, CC BY-SA 4.0');
  }],
  [23.75, t => { // She was an executive producer on both.
    const u = t - 23.75; rays(t, CHERRY, '#dd2350', 860); line([['She', 23.75], ['was', 23.93], ['an', 24.12]], 540, 290, 104, t); line([['executive', 24.21, { font: 'serif', color: BUTTER }], ['producer', 24.85, { font: 'serif', color: BUTTER }]], 540, 440, 140, t, .2);
    sticker('g19', .84 + u * .01, 500, 920, 540, 1252); g.fillStyle = CREAM; g.fillRect(0, 1240, W, 680); for (let i = 0; i < 28; i++) { g.beginPath(); g.arc(20 + i * 40, 1240, 14, 0, 7); g.fill(); }
    [['Anyone But You', 1355, 25.1], ['The Housemaid', 1475, 25.4]].forEach(([s, y, a]) => { text(s, 120, y, 92, { font: 'bold', color: INK }); g.fillStyle = CHERRY; g.beginPath(); g.roundRect(850, y - 82, 100, 100, 16); g.fill(); check(900, y - 32, 32, prog(t, a, .22), CREAM); });
    line([['on', 25.46, ib], ['both', 25.64, ib]], 540, 1625, 96, t, .42); note('Los Angeles, 2019. Photo: Glenn Francis, CC BY-SA 4.0', 1840, ink);
  }],
  [26.5, t => { // And the sequel is already dated.
    const u = t - 26.5; fill(WINE); pic(tone.cinema, 2.05 - u * .03, 700, 430, 540, 900); line([['And', 26.5], ['the', 26.65], ['sequel', 26.71, { ...it, color: BUTTER }]], 540, 345, 124, t);
    const a = out(prog(t, 26.5, .35)); g.save(); g.translate(540, 900 + 400 * (1 - a)); g.rotate(.04 - u * .012); shadow(() => { g.fillStyle = CREAM; g.beginPath(); g.roundRect(-340, -400, 680, 780, 24); g.fill(); }, 'rgba(0,0,0,.6)', 60, 24); g.fillStyle = CHERRY; g.beginPath(); g.roundRect(-340, -400, 680, 190, [24, 24, 0, 0]); g.fill();
    big('December', 0, -270, 118); g.fillStyle = WINE; for (const x of [-200, 200]) { g.beginPath(); g.arc(x, -385, 20, 0, 7); g.fill(); } big('17', 0, 165, 430, { color: INK }); big('2027', 0, 320, 130, { color: CHERRY }); g.restore();
    line([['is', 27.2, cb], ['already', 27.31, cb], ['dated', 27.7, rb]], 540, 1440, 108, t, .42); note("The Housemaid's Secret, announced release", 1540); note('Stock photo');
  }],
  [28.46, t => { // So what's her price now?
    cover(t, '$7.5M', '$???', 1, t - 28.46); line([['So', 28.46, ib], ["what's", 28.59, ib], ['her', 28.84, ib]], t < 28.93 ? 540 : OFF, 1500, 108, t, .42); line([['price', 28.93, ib], ['now?', 29.38, ib]], t >= 28.93 ? 540 : OFF, 1500, 124, t, .42); note('Photo: Jay Dixit, CC BY-SA 4.0', 1840, ink);
  }],
];
function ticketless(s, c) { shadow(() => { g.fillStyle = CHERRY; g.beginPath(); g.moveTo(-430, 0); g.lineTo(-330, -118); g.lineTo(430, -118); g.lineTo(430, 118); g.lineTo(-330, 118); g.closePath(); g.fill(); }); g.fillStyle = CREAM; g.beginPath(); g.arc(-340, 0, 20, 0, 7); g.fill(); big(s, 40, 82, 235, { color: c }); }

// Cuts: the new scene slides in like a ticket with a punched edge, or snaps in with a quick zoom.
const slide = { 3.7: [0, 1], 5.5: [1, 0], 10: [0, 1], 16: [-1, 0], 20.5: [0, 1], 23.75: [1, 0], 26.5: [0, -1] };
scenes.map(s => s[1]).forEach((fn, i, raw) => {
  const t0 = scenes[i][0], d = slide[t0]; if (!i) return;
  scenes[i][1] = t => {
    if (d) {
      const p = out(prog(t + 1 / 24, t0, .34)); if (p >= .999) return fn(t); raw[i - 1](t); const ox = d[0] * W * (1 - p), oy = d[1] * H * (1 - p);
      g.save(); g.translate(ox, oy); g.beginPath(); g.rect(0, 0, W, H); const r = 26, n = 60;
      if (d[0]) for (let y = 30; y < H + n; y += n) { const x = d[0] > 0 ? 0 : W; g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } else for (let x = 30; x < W + n; x += n) { const y = d[1] > 0 ? 0 : H; g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }
      g.clip(); g.fillStyle = CREAM; g.fillRect(-40, -40, W + 80, H + 80); fn(t); g.restore();
    } else { const k = 1 + .14 * (1 - out(prog(t, t0, .25))); k > 1.001 ? cam(k, 0, 0, () => fn(t)) : fn(t); }
  };
});
const enter = {}, hits = [], bright = [0, 2.04, 5.5, 18.15, 20.5, 23.75, 28.46];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['t04', 'cinema', 'seats'].map(k => get(k, `photos/${k}.jpg`)), ...['t01', 't02', 't05', 't06', 't07', 'b23', 'g19'].map(k => get(k, `photos/${k}-s.webp`))]);
  tone.cinema = duo(img.cinema, '#25020e', '#ff5a7c', 1.3, .02); tone.seats = duo(img.seats, '#25020e', '#d03a60', 1.3, .04); render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
