// "He said no": vertical Short. Look: cut-paper poster, flat red / cobalt / yellow, stickers with a paper edge.
// Cuts sit on a 120 BPM grid, words on the recorded voice (words.json). Key text stays above y = 1520.
const DUR = 30, FPS = 24, RD = '#e3231b', BL = '#1b3fe0', YE = '#ffc31f', PA = '#f5efe2', IK = '#0c0d12';
const A = layer(), B = layer(), img = {}, tone = {}, stick = {}, PAD = 40;
const pb = { box: PA, color: IK, font: 'bold' }, kb = { box: IK, color: PA, font: 'bold' }, rb = { box: RD, color: PA, font: 'bold' }, bl = { box: BL, color: PA, font: 'bold' }, yb = { box: YE, color: IK, font: 'bold' }, OFF = -2000;
// Head centre x, y and head width, as fractions of each photo.
const HEAD = { w16: [.49, .34, .7], w17: [.52, .33, .67], tc19: [.45, .235, .48], tk1: [.5, .235, .42], tk4: [.43, .115, .29], wm11: [.46, .23, .44], k13: [.55, .24, .33] };

function flat(c) { g.fillStyle = c; g.fillRect(0, 0, W, H); }
function pic(m, scale, fx, fy, sx = 540, sy = 960) { g.save(); g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore(); }
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
// Halftone: dots that grow towards a corner.
function half(c, cx, cy, r, alpha = .3) {
  g.save(); g.fillStyle = c; g.globalAlpha = alpha;
  for (let y = 0, j = 0; y < H + 40; y += 34, j++) for (let x = j % 2 * 20; x < W + 40; x += 40) { const s = 19 * clamp(1 - Math.hypot(x - cx, y - cy) / r); if (s > 1.5) { g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } }
  g.restore();
}
function rays(c, cx, cy, t, alpha = .16) { g.save(); g.globalAlpha = alpha; g.fillStyle = c; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + t * .05, b = a + .22; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 2600 * Math.cos(a), cy + 2600 * Math.sin(a)); g.lineTo(cx + 2600 * Math.cos(b), cy + 2600 * Math.sin(b)); g.fill(); } g.restore(); }
// Person sticker, head centred on (hx, hy) and hw pixels wide.
function person(key, hx, hy, hw) {
  const [fx, fy, fw] = HEAD[key], m = img[key], w = hw / fw, k = w / m.width, s = stick[key];
  g.save(); g.imageSmoothingQuality = 'high'; g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 30; g.shadowOffsetX = 14; g.shadowOffsetY = 16;
  g.drawImage(s, hx - fx * w - PAD * k, hy - fy * m.height * k - PAD * k, s.width * k, s.height * k); g.restore();
}
// Solid paper block with a slanted top edge. It hides where each photo ends.
function slab(y, c, tilt = 26) { g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 24; g.shadowOffsetY = -6; g.fillStyle = c; g.beginPath(); g.moveTo(-40, y + tilt); g.lineTo(W + 40, y - tilt); g.lineTo(W + 40, H + 40); g.lineTo(-40, H + 40); g.fill(); g.restore(); }
function big(s, x, y, size, t, t0, { color = PA, align = 'center', font = 'bold', rot = 0 } = {}) { if (t < t0) return; const k = 1 + .22 * (1 - out(prog(t, t0, .25))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); text(s, 0, 0, size, { font, align, color }); g.restore(); }
function tag(s, cx, cy, size, bg, fg, rot = 0) { const w = measure(s, size, 'bold') + size * .5; g.save(); g.translate(cx, cy); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 16; g.shadowOffsetY = 8; g.fillStyle = bg; g.fillRect(-w / 2, -size * .66, w, size * 1.32); g.shadowColor = 'transparent'; text(s, 0, size * .36, size, { font: 'bold', align: 'center', color: fg }); g.restore(); }
function note(s, y, color = PA, size = 32) { text(s, 540, y, size, { font: 'mono', align: 'center', color, alpha: .9 }); }
// Cinema ticket; one stands for $10 million.
function ticket(x, y, w, h, c, hole, line) {
  g.beginPath(); g.rect(x, y, w, h); if (line) { g.strokeStyle = c; g.lineWidth = 3; g.globalAlpha = .55; g.stroke(); g.globalAlpha = 1; return; }
  g.fillStyle = c; g.fill(); g.fillStyle = hole; for (const X of [x, x + w]) { g.beginPath(); g.arc(X, y + h / 2, h * .17, 0, 7); g.fill(); } for (let i = 1; i < 6; i++) g.fillRect(x + w * .68, y + h * i / 6 - 3, 4, 6);
}
function wall(n, t, t0, d, c, hole, ghost = 0) { // 8 across
  for (let i = 0; i < Math.max(n, ghost); i++) { const x = 74 + (i % 8) * 118, y = 760 + Math.floor(i / 8) * 104; if (i >= n) ticket(x, y, 106, 82, c, hole, true); else { const a = t0 + i / n * d, p = out(prog(t, a, .18)); if (p > 0) ticket(x, y - 40 * (1 - p), 106, 82, c, hole); else if (ghost) ticket(x, y, 106, 82, c, hole, true); } }
}

const scenes = [
  [0, t => { // Will Smith said no / opening frame and thumbnail
    flat(RD); g.fillStyle = BL; g.beginPath(); g.moveTo(610, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(470, H); g.fill(); half(IK, 0, 1200, 900, .28); half(IK, W, 1200, 900, .28);
    text('HE SAID', 540, 356, 222, { font: 'bold', align: 'center', color: PA });
    person('w16', 540, 815 - t * 4, 640 + t * 14); slab(1170, PA);
    text('NO', 60, 1534, 455, { font: 'bold', color: RD }); tag('$35M?', 856, 1380, 108, IK, YE, -.07);
  }],
  [1, t => { // to The Matrix
    const u = t - 1; flat(BL); half(IK, 1080, 300, 1100, .3);
    big('to The', 70, 370, 190, t, 1.0, { align: 'left' }); big('Matrix', 540, 640, 345, t, 1.2, { color: PA });
    person('wm11', 560 + 500 * (1 - out(prog(t, 1, .3))) + u * 12, 940, 440); slab(1210, YE); text('Will Smith', 540, 1400, 150, { font: 'bold', align: 'center', color: IK });
  }],
  [2.25, t => { // He says the directors' big pitch was
    const u = t - 2.25; flat(PA); half(RD, 0, 500, 1000, .9);
    person('tc19', 560, 880 + 300 * (1 - out(prog(t, 2.25, .3))), 470 + u * 12); slab(1240, RD, -26);
    line([['He', 2.31, kb], ['says', 2.38, kb]], 540, 300, 104, t, .42); line([['the', 2.65, kb], ["directors'", 2.73, kb]], 540, 440, 104, t, .42);
    line([['big', 3.3, { font: 'bold' }], ['pitch', 3.55, { font: 'bold', color: YE }], ['was', 3.9, { font: 'bold' }]], 540, 1440, 150, t, .26);
  }],
  [4, t => { // stopping in the middle of a jump
    const hit = 4.79, stop = t >= hit, rise = Math.min(1, (t - 4) / (hit - 4)), y = lerp(185, 0, out(rise)), z = 1.25;
    pic(stop ? tone.jumpHot : img.jump, z, 560, 960, 540, 1010 + y);
    if (stop) { const p = out(prog(t, hit, .5)); for (let i = 0; i < 4; i++) frame(110 + i * 26, 560 - i * 26, 760, 800, clamp(p * 1.6 - i * .15), i ? 'rgba(245,239,226,.45)' : PA); g.fillStyle = PA; g.fillRect(890, 1180, 44, 150); g.fillRect(964, 1180, 44, 150); }
    line([['stopping', 4.05, kb]], t < 4.55 ? 540 : OFF, 330, 140, t); line([['in', 4.59, kb], ['the', 4.72, kb], ['middle', 4.79, yb]], 540, 330, 112, t, .42); line([['of', 5.13, kb], ['a', 5.23, kb], ['jump', 5.28, rb]], 540, 480, 112, t, .42);
    text('Stock photo', 1010, 1510, 32, { font: 'mono', align: 'right', alpha: .9 });
  }],
  [6, t => { // He wasn't sold.
    const u = t - 6; pic(tone.tk3, 1.12 + u * .04, 800, 640, 600, 520);
    line([['He', 6.06, pb], ["wasn't", 6.12, pb], ['sold.', 6.39, yb]], 540, 1500, 136, t, .42);
  }],
  [7, t => { // So he made Wild Wild West instead.
    const u = t - 7; flat('#f7dfae'); half(RD, 200, -60, 720, .35); pic(tone.valley, 1.95 + u * .02, 640, 160, 540, 1000);
    g.fillStyle = '#5a0f0a'; g.fillRect(0, 1700, W, 220);
    [['WILD', 7.6, 530], ['WILD', 8.07, 780], ['WEST', 8.57, 1030]].forEach(([s, a, y]) => big(s, 60, y, 268, t, a, { color: RD, align: 'left' }));
    person('tk4', 862 + 420 * (1 - out(prog(t, 7, .35))), 560, 135); slab(1590, IK, 10);
    line([['So', 7.18, kb], ['he', 7.32, kb], ['made', 7.38, kb]], 340, 250, 84, t, .42); line([['instead', 8.86, kb]], 260, 1240, 100, t);
    note('Monument Valley. Stock photo', 1680, PA, 28);
  }],
  [9.75, t => { // The Matrix made more than four hundred and sixty million
    const u = t - 9.75, z = 1.72 + u * .03, X = 1000, Y = 410; flat('#050b2e'); pic(tone.cinema, z, X, Y, 540, 900); 
    g.fillStyle = '#050b2e'; const r = g.createLinearGradient(0, 200, 0, 520); r.addColorStop(0, '#050b2e'); r.addColorStop(1, 'rgba(5,11,46,0)'); g.fillStyle = r; g.fillRect(0, 0, W, 520);
    line([['The', 9.81, pb], ['Matrix', 9.87, pb], ['made', 10.37, pb]], 540, 340, 112, t, .42);
    line([['more', 10.63, { font: 'bold', color: IK }], ['than', 10.89, { font: 'bold', color: IK }]], 540, 800, 84, t); big('$460M', 540, 975, 200, t, 11.07, { color: BL });
    note('Stock photo of a cinema', 1500);
  }],
  [12.25, t => { // dollars in tickets: 46 tickets
    flat(BL); half(IK, 540, 1900, 1100, .3); text('$460M+', 540, 550, 262, { font: 'bold', align: 'center' }); wall(46, t, 12.1, .9, PA, BL);
    line([['million', 12.34, { font: 'bold' }], ['dollars', 12.73, { font: 'bold' }]], t < 13.2 ? 540 : OFF, 690, 104, t); line([['in', 13.22, yb], ['tickets', 13.33, yb]], 540, 690, 104, t, .42);
    text('The Matrix', 540, 290, 110, { font: 'serif', align: 'center' }); note('1 ticket = $10 million', 1440); note('Worldwide, original 1999 release', 1492);
  }],
  [14.25, t => { // Wild Wild West?
    const u = t - 14.25; flat(RD); rays(IK, 540, 900, t); person('tk1', 540, 800 + 350 * (1 - out(prog(t, 14.25, .3))), 440 + u * 16); slab(1190, PA);
    line([['Wild', 14.31, { font: 'bold', color: IK }], ['Wild', 14.67, { font: 'bold', color: IK }]], 540, 1345, 170, t); line([['West?', 15.11, { font: 'bold', color: RD }]], 540, 1515, 180, t);
  }],
  [15.75, t => { // About two hundred and twenty.
    flat(RD); half(IK, 540, 1900, 1100, .3); text('Wild Wild West', 540, 290, 110, { font: 'serif', align: 'center' });
    line([['about', 15.91, kb]], 540, 690, 92, t); big('$220M', 540, 560, 300, t, 16.2); wall(22, t, 16.2, .7, PA, RD, 46);
    note('1 ticket = $10 million', 1440); note('Worldwide, original 1999 release', 1492);
  }],
  [17.5, t => { // And it reportedly cost a hundred and seventy to make.
    const u = t - 17.5; flat(YE); half(RD, 1080, 0, 1100, .5); const base = 1430, bar = (x, v, t0, c, l) => { const p = t0 ? out(prog(t, t0, .5)) : 1, h = v * 2.4 * p; g.fillStyle = c; g.fillRect(x, base - h, 380, h); if (p > .3) text(l, x + 190, base - 40, 118, { font: 'bold', align: 'center', color: PA }); return base - h; };
    bar(120, 222, 0, RD, '$220M'); const top = bar(580, 170, 18.4, IK, '$170M'); person('tk4', 310, 438 - 300 * (1 - out(prog(t, 17.5, .3))), 50);
    g.fillStyle = IK; g.fillRect(80, base, 920, 8); text('Tickets', 310, 1495, 56, { font: 'bold', align: 'center', color: IK }); text('Reported cost', 770, 1495, 56, { font: 'bold', align: 'center', color: IK });
    line([['And', 17.69, kb], ['it', 17.81, kb], ['reportedly', 17.87, kb]], t < 18.5 ? 540 : OFF, 280, 100, t, .42); line([['cost', 18.53, kb], ['$170M', 18.93, rb]], t < 20 ? 540 : OFF, 280, 110, t, .42); line([['to', 20.05, kb], ['make', 20.15, kb]], 540, 280, 110, t, .42);
  }],
  [21, t => { // Keanu Reeves took the role
    const u = t - 21; pic(tone.kc, 1.2 + u * .05, 760, 620, 560, 644); line([['Keanu', 21.06, yb], ['Reeves', 21.45, yb]], 540, 1385, 124, t, .42); line([['took', 21.86, pb], ['the', 22.08, pb], ['role', 22.15, pb]], 540, 1520, 100, t, .42);
  }],
  [22.75, t => { // and reportedly made thirty-five million from the first film
    const u = t - 22.75; flat(YE); rays(RD, 540, 800, t, .5); person('k13', 560, 630 + 110 * (1 - out(prog(t, 22.75, .3))), 400 + u * 8); slab(1015, IK, -26);
    line([['and', 22.85, { font: 'bold' }], ['reportedly', 22.99, { font: 'bold', color: YE }], ['made', 23.55, { font: 'bold' }]], t < 24.95 ? 540 : OFF, 1190, 92, t); big('$35M', 540, 1462, 315, t, 23.8, { color: PA });
    line([['from', 24.99, { font: 'bold' }], ['the', 25.17, { font: 'bold' }], ['first', 25.23, { font: 'bold', color: YE }], ['film', 25.6, { font: 'bold', color: YE }]], 540, 1135, 92, t); if (t > 23.9) note('Reported by ABC News, 2001', 1530);
  }],
  [26, t => { // Will's own verdict?
    const u = t - 26; flat(BL); half(IK, 0, 0, 1300, .35); person('w17', 560, 800, 600 + u * 26); slab(1190, YE);
    line([["Will's", 26.06, { font: 'bold', color: IK }], ['own', 26.26, { font: 'bold', color: IK }]], 540, 1345, 140, t); line([['verdict?', 26.56, { font: 'bold', color: RD }]], 540, 1505, 180, t);
  }],
  [27.5, t => { // He says he probably would have messed The Matrix up.
    const u = t - 27.5; flat(PA); half(RD, 1080, 1700, 1100, .8);
    line([['He', 27.44, kb], ['says', 27.56, kb], ['he', 27.8, kb]], 300, 270, 84, t, .42);
    const row = (ws, y, size) => { let x = 66; ws.forEach(([s, a, c]) => { popWord(s, x, y, size, t, a, { font: 'bold', color: c || IK }); x += measure(s, size, 'bold') + size * .26; }); };
    row([['probably', 27.9]], 440, 148); row([['would', 28.39], ['have', 28.54]], 590, 148); row([['messed', 28.63, RD]], 740, 148); row([['The', 28.89], ['Matrix', 28.96], ['up.', 29.39, RD]], 890, 148);
    person('w16', 560, 1330 + 200 * (1 - out(prog(t, 27.45, .3))), 480 + u * 8); slab(1625, IK, 14);
  }],
];
const enter = { 2.25: ['blocks', .25], 7: ['blocks', .3], 9.75: ['threshold', .3], 14.25: ['blocks', .25], 17.5: ['blocks', .25], 21: ['threshold', .3], 26: ['blocks', .25] };
const hits = [1, 4.79, 11.07, 16.2, 23.8], bright = scenes.map(s => s[0]);

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['cinema', 'jump', 'valley', 'kc', 'tk3'].map(k => get(k, `photos/${k}.jpg`)), ...Object.keys(HEAD).map(k => get(k, `photos/${k}.webp`))]);
  for (const k in HEAD) { // paper edge around each cut-out
    const m = img[k], e = k === 'tk4' ? 7 : 13, s = layer(m.width + PAD * 2, m.height + PAD * 2), f = layer(s.width, s.height), q = s.getContext('2d'), r = f.getContext('2d');
    for (let a = 0; a < 6.28; a += .26) r.drawImage(m, PAD + e * Math.cos(a), PAD + e * Math.sin(a)); r.globalCompositeOperation = 'source-in'; r.fillStyle = PA; r.fillRect(0, 0, f.width, f.height); q.drawImage(f, 0, 0); q.drawImage(m, PAD, PAD); stick[k] = s;
  }
  tone.jumpHot = duo(img.jump, '#1d0206', '#ff7a4a', 1.5, .14); tone.tk3 = duo(img.tk3, '#2b0303', '#ffd9c2', 1.25, .06); tone.valley = duo(img.valley, '#5a0f0a', '#f7dfae', 1.5, .12);
  tone.cinema = duo(img.cinema, '#050b2e', '#f5efe2', 1.2, .08); tone.kc = duo(img.kc, '#07104a', '#f5efe2', 1.25, .04); render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
