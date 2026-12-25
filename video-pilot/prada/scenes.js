// "Same pay": 31 s vertical Short. Fashion-editorial look: cherry, blush and cream, sticker cut-outs, price tags,
// curtain wipes and camera flashes. Words are timed to the recorded voice (words.json). Key text stays above y = 1520.
const DUR = 31, FPS = 24, CHERRY = '#d0112b', DEEP = '#7d0618', BLUSH = '#f7c3c6', CREAM = '#fbf1e4', GOLD = '#ffc94d', NOIR = '#17070b';
const A = layer(), B = layer(), img = {}, stick = {}, OFF = -3000;
const ink = { color: NOIR }, nb = { box: NOIR, color: CREAM }, cb = { box: CREAM, color: NOIR }, rb = { box: CHERRY, color: CREAM };

function pic(m, scale, fx, fy, sx = 540, sy = 960) { // image point (fx, fy) lands on screen point (sx, sy)
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale);
}
function sticker(m, r = 13) { // white paper edge around a cut-out
  const c = layer(m.width + 80, m.height + 80), s = layer(c.width, c.height), q = s.getContext('2d'); q.drawImage(m, 40, 40); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#fff'; q.fillRect(0, 0, c.width, c.height);
  const k = c.getContext('2d'); for (let a = 0; a < 32; a++) k.drawImage(s, Math.cos(a * Math.PI / 16) * r, Math.sin(a * Math.PI / 16) * r); k.drawImage(m, 40, 40); return c;
}
function who(id, scale, fx, fy, sx, sy, shadow = 'rgba(40,0,8,.55)') { g.save(); g.shadowColor = shadow; g.shadowBlur = 40; pic(stick[id], scale, fx + 40, fy + 40, sx, sy); g.restore(); }
function grad(y0, y1, c0, c1) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, c0); r.addColorStop(1, c1); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function rays(c0, c1, t, y = 1000) { // slow-turning runway spotlights
  fill(c0); g.save(); g.translate(540, y); g.rotate(t * .05); g.fillStyle = c1; for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(-300, -1700); g.lineTo(300, -1700); g.fill(); } g.restore();
}
function curtain(c0, c1, t) { fill(c0); g.fillStyle = c1; for (let x = -120; x < W; x += 120) g.fillRect(x + (t * 14) % 120, 0, 60, H); }
function big(s, x, y, size, o = {}) { // headline with a hard offset shadow
  if (o.under !== null) text(s, x + size * .035, y + size * .035, size, { font: 'bold', align: 'center', ...o, color: o.under || NOIR }); text(s, x, y, size, { font: 'bold', align: 'center', ...o });
}
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.25 - .25 * out(prog(t, t0, .28)); g.save(); g.translate(x, y); g.scale(k, k); big(s, 0, 0, size, o); g.restore(); }
function note(s, y, o = {}) { const w = measure(s, 34, 'mono'); g.save(); g.globalAlpha *= .82; g.fillStyle = NOIR; g.fillRect(540 - w / 2 - 20, y - 40, w + 40, 58); g.restore(); text(s, 540, y, 34, { font: 'mono', align: 'center', color: CREAM, ...o }); }
function price(s, x, y, w, t, t0, i = 0) { // swinging paper price tag, hung from the top edge
  if (t < t0) return; const p = out(prog(t, t0, .35)), a = Math.exp(-(t - t0) * 3.2) * Math.sin((t - t0) * 13 + i) * .22, h = w * .52;
  g.save(); g.translate(x, y - 420 * (1 - p)); g.rotate(a); g.strokeStyle = NOIR; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -90); g.lineTo(0, -8); g.stroke();
  g.shadowColor = 'rgba(40,0,8,.45)'; g.shadowBlur = 24; g.shadowOffsetY = 10; g.fillStyle = CREAM; g.beginPath(); g.moveTo(-w * .32, -26); g.lineTo(w * .32, -26); g.lineTo(w / 2, 34); g.lineTo(w / 2, h); g.lineTo(-w / 2, h); g.lineTo(-w / 2, 34); g.fill(); g.shadowColor = 'transparent';
  g.fillStyle = NOIR; g.beginPath(); g.arc(0, 2, 10, 0, 7); g.fill(); text(s, 0, h * .78, w * .265, { font: 'bold', align: 'center', color: CHERRY }); g.restore();
}
function disc(id, scale, fx, fy, x, y, r, c = BLUSH) { // round portrait
  g.save(); g.fillStyle = CREAM; g.beginPath(); g.arc(x, y, r + 9, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.clip(); pic(img[id], scale, fx, fy, x, y); g.restore();
}

function cover(t) { // opening frame = thumbnail
  rays(CHERRY, '#dd2540', t, 1000); const say = t < 1.05 ? 0 : t < 1.95 ? 1 : 2, pop = (i, a) => say === i && i ? 1 + .1 * Math.sin(Math.PI * prog(t, a, .5)) : 1, z = 1 + t * .008;
  big('$12.5M', 540, 470, 312, { color: '#fff' });
  who('ah26b', .67 * z * pop(1, 1.05), 630, 520, 205, 985); who('ebw_f', .74 * z * pop(2, 1.95), 640, 480, 880, 985);
  who('ms26b', .82 * z, 630, 500, 540, 1090); grad(1560, 1920, 'rgba(60,0,12,0)', 'rgba(40,0,8,.9)');
  g.save(); g.translate(540, 612); g.rotate(-.03); g.fillStyle = GOLD; g.fillRect(-235, -100, 470, 132); text('EACH?', 0, 8, 132, { font: 'bold', align: 'center', color: NOIR }); g.restore();
  if (say === 0) { const w = measure('Meryl Streep', 100, 'bold'); g.fillStyle = CREAM; g.fillRect(540 - w / 2 - 34, 1385, w + 68, 134); text('Meryl Streep', 540, 1487, 100, { font: 'bold', align: 'center', color: NOIR }); }
  else { const [a, b] = say === 1 ? ['Anne', 'Hathaway'] : ['Emily', 'Blunt'], w = Math.max(measure(a, 88, 'bold'), measure(b, 88, 'bold')) + 48, x = say === 1 ? 24 : W - 24 - w, k = 1.2 - .2 * out(prog(t, say === 1 ? 1.05 : 1.95, .2)); g.save(); g.translate(x + w / 2, 1330); g.scale(k, k); g.fillStyle = GOLD; g.fillRect(-w / 2, -102, w, 214); text(a, 0, -20, 88, { font: 'bold', align: 'center', color: NOIR }); text(b, 0, 80, 88, { font: 'bold', align: 'center', color: NOIR }); g.restore(); }
}

const scenes = [
  [0, cover], // Meryl Streep, Anne Hathaway and Emily Blunt
  [2.7, t => { // reportedly got the exact same pay.
    const u = t - 2.7; [[BLUSH, 'ms16b_f', .56, 590, 520], [CREAM, 'ah23', .56, 560, 520], [CHERRY, 'eb25_f', .5, 700, 540]].forEach(([c, id, k, fx, fy], i) => {
      g.save(); g.beginPath(); g.rect(i * 360, 0, 360, H); g.clip(); fill(c); who(id, k * (1.12 + u * .02), fx, fy, i * 360 + 180, 900 + 500 * (1 - out(prog(t, 2.5 + i * .06, .35)))); g.restore(); });
    grad(1130, 1440, 'rgba(30,0,8,0)', '#1e0008'); g.fillStyle = '#1e0008'; g.fillRect(0, 1439, W, 481); g.fillStyle = NOIR; g.fillRect(358, 0, 5, H); g.fillRect(718, 0, 5, H);
    line([['reportedly', 2.74, nb], ['got', 3.33, nb], ['the', 3.54, nb]], 540, 330, 96, t, .42); line([['exact', 3.65, nb], ['same', 4.05, { box: GOLD, color: NOIR }], ['pay', 4.36, nb]], 540, 480, 124, t, .42);
    [3.65, 4.05, 4.36].forEach((s, i) => price('$12.5M', 180 + i * 360, 1260, 306, t, s, i)); note('Reported by Variety', 1500);
  }],
  [5, t => { // Twelve and a half million dollars. Each.
    const u = t - 5, each = t >= 6.8; curtain(each ? CHERRY : CREAM, each ? '#c00d25' : '#f6e6d3', t); const v = 12.5 * out(prog(t, 5.0, .75));
    big('$' + v.toFixed(1), 540, 540, 400, { color: each ? '#fff' : CHERRY, under: each ? NOIR : BLUSH }); line([['million', 5.75, { font: 'serif', k: 1.3, color: each ? GOLD : NOIR }], ['dollars', 6.11, { font: 'serif', k: 1.3, color: each ? GOLD : NOIR }]], 540, 715, 140, t, .26);
    if (!each) who('ah26', 1.0 + u * .03, 640, 1130, 540, 1935);
    else { const p = out(prog(t, 6.8, .3)); who('ah23', .6, 560, 480, 190, 1060 + 300 * (1 - p)); who('ebw2_f', .52, 665, 600, 890, 1070 + 300 * (1 - p)); who('ms24', .88, 530, 420, 530, 1080 + 300 * (1 - p)); }
    grad(each ? 1250 : 1500, 1920, 'rgba(30,0,8,0)', 'rgba(30,0,8,.92)');
    if (each) { const k = 1.3 - .3 * out(prog(t, 6.8, .25)); g.save(); g.translate(540, 1480); g.scale(k, k); g.rotate(-.03); g.fillStyle = GOLD; g.fillRect(-270, -170, 540, 215); text('Each.', 0, 0, 200, { font: 'bold', align: 'center', color: NOIR }); g.restore(); }
    note('Reported by Variety', 1610);
  }],
  [7.5, t => { // It was for The Devil Wears Prada 2.
    const u = t - 7.5, z = 1.27 + u * .02; fill('#cdc8dc'); pic(img.seoul2, z, 625, 1100, 540, 1760); grad(1760 - 1100 * z - 2, 1760 - 1100 * z + 200, '#cdc8dc', 'rgba(205,200,220,0)'); grad(1420, 1772, 'rgba(23,7,11,0)', 'rgba(23,7,11,.96)'); g.fillStyle = 'rgba(23,7,11,.97)'; g.fillRect(0, 1770, W, 150);
    line([['It', 7.56, nb], ['was', 7.62, nb], ['for', 7.75, nb]], t < 7.87 ? 540 : OFF, 330, 110, t, .42);
    if (t >= 7.87) line([['The', 7.87, { ...ink, font: 'bold' }], ['Devil', 7.98, { font: 'bold', color: CHERRY }]], 540, 320, 150, t, .26); line([['Wears', 8.35, { ...ink, font: 'bold' }], ['Prada', 8.71, { ...ink, font: 'bold' }], ['2', 9.03, { ...rb, font: 'bold' }]], 540, 480, 150, t, .28);
    note('At the film\u2019s Seoul event, April 2026', 1610);
  }],
  [9.75, t => { // The trick has a name: favored nations.
    const u = t - 9.75, k = out(prog(t, 9.75, .4)); curtain(BLUSH, '#f4b5ba', t); who('ms24', 1.0 + u * .02, 520, 560, 545, 1230 + 900 * (1 - k));
    grad(1330, 1920, 'rgba(60,0,14,0)', 'rgba(60,0,14,.95)');
    line([['The', 9.81, ink], ['trick', 9.87, ink], ['has', 10.12, ink], ['a', 10.26, ink], ['name:', 10.31, ink]], 540, 330, 98, t);
    slam('favored', 540, 500, 210, t, 10.95, { font: 'serif', color: CHERRY, under: CREAM }); slam('nations', 540, 670, 210, t, 11.4, { font: 'serif', color: CHERRY, under: CREAM });
    if (t > 11.55) { const p = out(prog(t, 11.55, .3)); g.globalAlpha = p; line([['same terms for all', 0, { font: 'bold', box: GOLD, color: NOIR }]], 540, 1470, 92, t); g.globalAlpha = 1; }
  }],
  [12.25, t => { // Nobody gets a better deal than anyone else.
    rays('#8f0a1e', '#a10f25', t, 1100); const base = 1500, h0 = 480, grow = out(prog(t, 12.25, .5)), up = t < 13.62 ? out(prog(t, 13.05, .25)) : 1 - out(prog(t, 13.62, .16)), snap = t >= 13.62;
    line([['Nobody', 12.36, { font: 'serif', k: 1.3, color: GOLD }], ['gets', 12.77]], 540, 330, 124, t, .28); line([['a', 13.03], ['better', 13.08], ['deal', 13.33]], 540, 465, 124, t); line([['than', 13.66, cb], ['anyone', 13.81, cb], ['else', 14.17, cb]], 540, 610, 96, t, .42);
    [['ah26b', .42, 640, 500, 0], ['ms26b', .4, 635, 470, 1], ['eb18', .47, 440, 700, 0]].forEach(([id, k, fx, fy, tall], i) => { const x = 190 + i * 350, h = (h0 * grow + (tall ? up * 130 : 0)), y = base - h; g.fillStyle = CREAM; g.fillRect(x - 150, y, 300, h); g.fillStyle = tall && up > .05 ? GOLD : BLUSH; g.fillRect(x - 150, y, 300, 26);
      text('$12.5M', x, y + 150, 82, { font: 'bold', align: 'center', color: CHERRY }); disc(id, k, fx, fy, x, y - 165, 145); });
    if (snap) { const p = prog(t, 13.62, .25), y = base - h0; g.save(); g.setLineDash([26, 16]); stroke([[20, y - 2], [1060, y - 2]], p, GOLD, 9); g.restore(); text('equal', 540, y + 300, 120, { font: 'serif', align: 'center', color: NOIR, alpha: p }); text('equal', 190, y + 300, 120, { font: 'serif', align: 'center', color: NOIR, alpha: p }); text('equal', 890, y + 300, 120, { font: 'serif', align: 'center', color: NOIR, alpha: p }); }
    g.fillStyle = NOIR; g.fillRect(0, base, W, H - base); note('Base pay, reported by Variety', 1580);
  }],
  [15, t => { // And there are reportedly bonuses, if the movie does well.
    const u = t - 15;
    if (t < 16.85) { fill('#000'); g.save(); pic(img.cash, 1.32 + u * .04, 700, 420, 540, 1150); g.restore(); grad(700, 1000, '#000', 'rgba(0,0,0,0)');
      line([['And', 15.06], ['there', 15.15], ['are', 15.25]], 540, 320, 100, t); line([['reportedly', 15.35, cb]], 540, 460, 100, t); slam('bonuses', 540, 690, 270, t, 15.96, { font: 'serif', color: GOLD, under: DEEP });
      who('ebw_f', .86 + u * .01, 640, 480, 540, 1080 + 900 * (1 - out(prog(t, 15.0, .4))), 'rgba(0,0,0,.8)'); grad(1330, 1920, 'rgba(0,0,0,0)', 'rgba(0,0,0,.95)'); note('Reported by Variety', 1500); return; }
    pic(img.heels, 1.42 + (t - 16.85) * .03, 700, 760, 540, 1060); grad(0, 700, 'rgba(60,0,14,.75)', 'rgba(60,0,14,0)'); grad(1500, 1920, 'rgba(60,0,14,0)', 'rgba(60,0,14,.8)');
    line([['if', 16.88, { font: 'serif', k: 1.7, color: GOLD }], ['the', 17.04], ['movie', 17.13]], 540, 380, 150, t); line([['does', 17.55, cb], ['well', 17.8, cb]], 540, 560, 140, t, .42); note('Stock photo', 1840, { alpha: .7 });
  }],
  [18.5, t => { // It did. Nearly seven hundred million dollars in tickets.
    if (t < 19.1) { rays(GOLD, '#ffd56e', t); who('seoul1', 1.0, 610, 700, 540, 1130); grad(1560, 1920, 'rgba(23,7,11,0)', 'rgba(23,7,11,.7)'); slam('It did.', 540, 400, 270, t, 18.5, { color: CHERRY, under: '#fff' }); return; }
    const u = t - 19.1, z = 1.2 + u * .012; fill('#050203'); pic(img.cinema, z, 679, 234, 540, 660); g.fillStyle = CREAM; g.fillRect(540 - 452 * z, 660 - 200 * z, 904 * z, 400 * z); grad(320, 430, '#050203', 'rgba(5,2,3,0)'); grad(1180, 1480, 'rgba(5,2,3,0)', '#050203'); g.fillStyle = '#050203'; g.fillRect(0, 1479, W, 441); g.fillRect(0, 0, W, 321);
    line([['Nearly', 19.12], ['seven', 19.4], ['hundred', 19.71]], 540, 330, 108, t); const v = 693.5 * out(prog(t, 19.02, 1.35)); big('$' + v.toFixed(1), 540, 720, 300, { color: CHERRY, under: BLUSH }); line([['million', 20.04, { font: 'serif', k: 1.2, ...ink }], ['dollars', 20.42, { font: 'serif', k: 1.2, ...ink }]], 540, 850, 110, t, .24);
    line([['in', 20.91, rb], ['tickets', 21.02, rb]], 540, 1180, 130, t, .42); if (t > 19.4) { const w = measure('Ticket sales. Not their pay.', 62, 'bold'); g.fillStyle = GOLD; g.fillRect(540 - w / 2 - 26, 1300, w + 52, 92); text('Ticket sales. Not their pay.', 540, 1366, 62, { font: 'bold', align: 'center', color: NOIR }); note('Worldwide, Box Office Mojo', 1460); }
  }],
  [22, t => { // So each could reportedly make more than twenty million.
    curtain('#3a0711', '#420914', t); line([['So', 22.06], ['each', 22.22, { font: 'serif', k: 1.3, color: GOLD }], ['could', 22.54]], 540, 320, 112, t, .28); line([['reportedly', 22.69, cb], ['make', 23.33, cb]], 540, 460, 96, t, .42);
    line([['more', 23.64], ['than', 23.81]], t < 23.95 ? 540 : OFF, 650, 130, t); slam('$20M+', 540, 730, 290, t, 23.95, { color: GOLD, under: CHERRY });
    [['ms26b', .37, 635, 470, 'Streep'], ['ah23', .37, 560, 480, 'Hathaway'], ['ebw2_f', .27, 665, 540, 'Blunt']].forEach(([id, k, fx, fy, n], i) => { const y = 895 + i * 215, a = out(prog(t, 22.1 + i * .1, .5)), b = out(prog(t, 23.3 + i * .08, .6)), x = 250, un = 38; g.fillStyle = CREAM; g.fillRect(x - 60, y - 52, (12.5 * un + 60) * a, 104);
      if (b) { const X = x + 12.5 * un; g.fillStyle = GOLD; g.fillRect(X, y - 52, 8 * un * b, 104); g.save(); g.beginPath(); g.rect(X, y - 52, 8 * un * b, 104); g.clip(); g.fillStyle = 'rgba(208,17,43,.28)'; for (let s = -4; s < 14; s++) { g.beginPath(); g.moveTo(X + s * 44 + t * 30 % 44, y + 52); g.lineTo(X + s * 44 + 20 + t * 30 % 44, y + 52); g.lineTo(X + s * 44 + 80 + t * 30 % 44, y - 52); g.lineTo(X + s * 44 + 60 + t * 30 % 44, y - 52); g.fill(); } g.restore(); if (b > .7) text('+ bonus', X + 152, y + 18, 54, { font: 'bold', align: 'center', color: NOIR }); }
      if (a > .8) text('$12.5M', x + 280, y + 24, 74, { font: 'bold', align: 'center', color: CHERRY }); disc(id, k, fx, fy, 150, y, 96); });
    note('Variety sources, if ticket sales stay strong', 1490, { size: 32 });
  }],
  [25, t => { // For the first film, Streep says she asked for double. And got it.
    const u = t - 25, hit = t >= 26.55; curtain(hit ? CHERRY : BLUSH, hit ? '#c00d25' : '#f4b5ba', t);
    if (!hit) { line([['For', 25.06, ink], ['the', 25.12, ink], ['first', 25.19, { ...ink, font: 'serif', k: 1.25 }], ['film', 25.53, { ...ink, font: 'serif', k: 1.25 }]], 540, 320, 112, t); big('2006', 540, 690, 440, { color: CHERRY, under: CREAM }); }
    else { line([['asked', 26.56], ['for', 26.81]], 540, 320, 112, t); slam('double', 540, 610, 350, t, 26.96, { font: 'serif', color: GOLD, under: DEEP }); }
    who('ms16_f', .7 + u * .012, 570, 620, 540, 1040); grad(1330, 1700, 'rgba(60,0,14,0)', 'rgba(60,0,14,.97)'); g.fillStyle = 'rgba(60,0,14,.97)'; g.fillRect(0, 1699, W, 221);
    line([['Streep', 25.84, cb], ['says', 26.19, cb], ['she', 26.4, cb]], hit ? OFF : 540, 1490, 104, t, .42); line([['And', 27.64, cb], ['got', 27.8, cb], ['it', 28.09, cb]], 540, 1490, 120, t, .42);
    note('Her own account, on TODAY', 1590); note('Photo: Tokyo, 2016', 1840, { alpha: .7 });
  }],
  [28.5, t => { // Would you ask for double?
    const u = t - 28.5; rays(CHERRY, '#dd2540', t, 1100); line([['Would', 28.56], ['you', 28.67, { font: 'serif', k: 1.25, color: GOLD }], ['ask', 28.81], ['for', 29.1]], 540, 330, 116, t, .28); slam('double?', 540, 600, 300, t, 29.22, { color: '#fff' });
    who('ms26b', .95 + u * .014, 630, 500, 540, 1080 + 900 * (1 - out(prog(t, 28.4, .3)))); grad(1500, 1920, 'rgba(60,0,12,0)', 'rgba(40,0,8,.9)');
    if (t > 29.5) { const k = out(prog(t, 29.5, .3)); g.save(); g.translate(540, 1500); g.scale(k, k); g.rotate(-.02); g.fillStyle = GOLD; g.fillRect(-330, -96, 660, 136); text('Yes or no?', 0, 4, 116, { font: 'bold', align: 'center', color: NOIR }); g.restore(); }
  }],
];
// Transitions: 'slats' = curtain strips dropping in, 'swipe' = red band pulling the next scene across.
const enter = { 2.7: ['slats', .3], 7.5: ['swipe', .4], 9.75: ['slats', .3], 12.25: ['swipe', .4], 15: ['slats', .3], 22: ['swipe', .4], 25: ['slats', .3], 28.5: ['swipe', .4] };
const hits = [5, 6.8, 9.05, 11.4, 13.62, 15.96, 16.85, 18.5, 19.1, 23.95, 26.96, 29.22], bright = [];
function slats(src, p) { const n = 9, w = W / n; for (let i = 0; i < n; i++) { const k = inout(clamp(p * 1.7 - (i % 3) * .35)); if (k > 0) g.drawImage(src, i * w, 0, w, H * k, i * w, 0, w, H * k); } }
function swipe(src, p) { const k = inout(p), x = lerp(-500, W + 340, k); g.save(); g.beginPath(); g.moveTo(-900, 0); g.lineTo(x + 160, 0); g.lineTo(x - 160, H); g.lineTo(-900, H); g.clip(); g.drawImage(src, 0, 0); g.restore(); g.fillStyle = GOLD; g.beginPath(); g.moveTo(x + 160, 0); g.lineTo(x + 240, 0); g.lineTo(x - 80, H); g.lineTo(x - 160, H); g.fill(); }
render = function (t) { // replaces the engine's player: own transitions, camera flash instead of glitch
  let i = scenes.length - 1; while (scenes[i][0] > t) i--; const [t0, fn] = scenes[i], [kind, d] = enter[t0] || []; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && t < t0 + d) { drawTo(A, () => scenes[i - 1][1](t)); drawTo(B, () => fn(t)); g.drawImage(A, 0, 0); (kind === 'slats' ? slats : swipe)(B, prog(t, t0 - .04, d + .04)); } else fn(t);
  for (const h of hits) if (t >= h && t < h + .2) { g.fillStyle = `rgba(255,250,240,${.5 * (1 - (t - h) / .2)})`; g.fillRect(0, 0, W, H); }
  finish(t, .1);
};

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  const cuts = ['ms26b', 'ms16_f', 'ms16b_f', 'ms24', 'ah26', 'ah26b', 'ah23', 'ebw_f', 'ebw2_f', 'eb25_f', 'eb18', 'seoul1'];
  await Promise.all([...cuts.map(k => get(k, `photos/${k}.webp`)), ...['seoul2', 'cinema', 'heels', 'cash'].map(k => get(k, `photos/${k}.jpg`))]);
  for (const k of cuts) stick[k] = sticker(img[k]);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
