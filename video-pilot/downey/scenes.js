// "From $500K to $80 Million": 29.5 s vertical Short. Cuts sit on the recorded voice (words.json).
// Look: cheque paper, banknote line-work, hot-rod red and gold. Green is saved for the villain.
// Shorts buttons cover the bottom and lower right, so key text stays above y = 1520.
const DUR = 29.5, FPS = 24, CREAM = '#f1e8d2', OX = '#6d0a10', HOT = '#c4161c', GOLD = '#f2b632', NAVY = '#0c1c4a', VIL = '#0f7a3a', LIME = '#b8ff6a';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK }, gb = { box: GOLD, color: INK }, OFF = -2000;

// Photo placed so that image point (fx, fy) sits at screen point (sx, sy).
function pic(m, scale, fx, fy, sx = 540, sy = 960, o = {}) {
  g.save(); g.globalAlpha *= o.alpha ?? 1; if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = o.blur || 60; } g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function fade(y0, y1, c) { // solid colour rising from y0 (clear) to y1 (full), then down to the bottom
  const [r, v, b] = hex(c), l = g.createLinearGradient(0, y0, 0, y1); l.addColorStop(0, `rgba(${r},${v},${b},0)`); l.addColorStop(1, `rgba(${r},${v},${b},1)`); g.fillStyle = l; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); g.fillStyle = c; if (y1 > y0) g.fillRect(0, y1 - 1, W, H - y1 + 1); else g.fillRect(0, 0, W, y1 + 1);
}
function glow(c, edge, y = 900, r1 = 1200) { fill(edge); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, edge); g.fillStyle = r; g.fillRect(0, 0, W, H); }
// Banknote line-work: a turning rosette of overlapping waves.
function rosette(x, y, r, t, c = GOLD, alpha = .22, n = 9, lobes = 12) {
  g.save(); g.translate(x, y); g.rotate(t * .05); g.strokeStyle = c; g.globalAlpha *= alpha; g.lineWidth = 2;
  for (let k = 0; k < n; k++) { g.beginPath(); for (let i = 0; i <= 240; i++) { const a = i / 240 * Math.PI * 2, R = r * (.72 + .28 * Math.sin(a * lobes + k / n * Math.PI * 2)) * (.55 + .45 * k / n); g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * R, Math.sin(a) * R); } g.stroke(); }
  g.restore();
}
function waves(t, c, alpha = .16, step = 46) { g.save(); g.strokeStyle = c; g.globalAlpha *= alpha; g.lineWidth = 2; for (let y = -40; y < H + 60; y += step) { g.beginPath(); for (let x = 0; x <= W; x += 24) g[x ? 'lineTo' : 'moveTo'](x, y + 20 * Math.sin(x * .012 + y * .01 + t * .8)); g.stroke(); } g.restore(); }
function gold(y0, y1) { const l = g.createLinearGradient(0, y0, 0, y1); l.addColorStop(0, '#fff0b0'); l.addColorStop(.45, '#f5bd3c'); l.addColorStop(.55, '#d98d14'); l.addColorStop(1, '#ffd977'); return l; }
function fit(s, w, font = 'bold') { return 100 * w / measure(s, 100, font); }
// Large word that lands at t0. Gold unless a colour is given.
function big(s, x, y, size, t, t0, o = {}) {
  if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = o.soft || 40; }
  text(s, 0, 0, size, { font: 'bold', align: 'center', color: gold(-size * .75, 0), ...o }); g.restore();
}
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 31 : 24, { font: 'mono', align: 'center', alpha: .75, ...o }); }
function chip(s, x, y, size, box = INK, color = PAPER, rot = 0) { const w = measure(s, size, 'bold'); g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = box; g.fillRect(-w / 2 - size * .35, -size * .98, w + size * .7, size * 1.36); text(s, 0, 0, size, { font: 'bold', color, align: 'center' }); g.restore(); }
function stamp(s, x, y, size, t, t0, c = HOT) { if (t < t0) return; const k = 1.6 - .6 * out(prog(t, t0, .18)), w = measure(s, size, 'bold'); g.save(); g.translate(x, y); g.rotate(-.14); g.scale(k, k); g.strokeStyle = c; g.lineWidth = 8; g.strokeRect(-w / 2 - 26, -size * .95, w + 52, size * 1.3); text(s, 0, 0, size, { font: 'bold', color: c, align: 'center' }); g.restore(); }

const scenes = [
  [0, t => { // Iron Man reportedly paid Robert Downey Jr. just five hundred thousand dollars.
    if (t < 1.7) {
      glow('#d3222a', '#3d0408', 950, 1150); rosette(540, 980, 640, t, GOLD, .3);
      big('$500K', 540, 668, fit('$500K', 970), t, -1, { shadow: 'rgba(30,0,0,.6)' });
      const z = 1.72 + t * .05; pic(img.d08, z, 503, 336, 540, 985, { shadow: 'rgba(20,0,0,.75)', blur: 70 }); fade(1480, 1860, '#2a0306');
      line([['Iron', -.1], ['Man', -.1], ['reportedly', .85], ['paid', 1.4]], 540, 320, 92, t); chip('reported pay', 540, 1470, 62, GOLD, INK); note('Downey promoting Iron Man, April 2008', 1570, { alpha: .95 });
    } else if (t < 3.02) {
      g.fillStyle = GOLD; g.fillRect(0, 0, W, H); rosette(540, 960, 900, t, '#8a4b00', .35, 11, 16); const z = 2.0 + (t - 1.7) * .08;
      line([['Robert', 1.77, { font: 'bold', color: INK }]], 540, 370, 190, t); big('Downey', 540, 650, fit('Downey', 1000), t, 2.09, { color: HOT });
      pic(img.d08, z, 503, 336, 540, 1060, { shadow: 'rgba(90,40,0,.6)' }); fade(1500, 1900, '#7a3f00'); line([['Jr.', 2.49, { ...wb, font: 'bold' }]], 540, 1518, 130, t);
    } else {
      const u = t - 3.02; glow('#a8131a', '#2c0306', 800, 1200); rosette(540, 700, 600, t, GOLD, .25); pic(img.d08, 1.42 + u * .02, 503, 336, 540, 730, { shadow: 'rgba(20,0,0,.7)' });
      line([['just', 3.07, { font: 'serif', k: 1.5, color: GOLD }]], 540, 380, 110, t);
      g.save(); g.translate(540, 1240 + 700 * (1 - out(prog(t, 2.95, .4)))); g.rotate(-.035 + u * .006); g.shadowColor = 'rgba(10,0,0,.7)'; g.shadowBlur = 50; g.shadowOffsetY = 20; g.fillStyle = CREAM; g.fillRect(-490, -240, 980, 500); g.shadowColor = 'transparent';
      g.beginPath(); g.rect(-490, -240, 980, 500); g.clip(); rosette(250, 40, 330, t, '#b98a2a', .4, 9, 14); g.strokeStyle = '#b98a2a'; g.lineWidth = 4; g.strokeRect(-470, -220, 940, 460);
      text('PAY TO', -440, -160, 28, { font: 'mono', color: '#6b5a35' }); text('Robert Downey Jr.', -440, -88, 74, { font: 'serif', color: INK }); g.fillStyle = '#8b7a50'; g.fillRect(-440, -68, 880, 3);
      const n = t < 3.31 ? '$' : t < 3.72 ? '$5' : t < 4.11 ? '$500' : '$500,000'; text(n, 0, 98, 190, { font: 'bold', color: HOT, align: 'center' });
      g.fillStyle = '#8b7a50'; g.fillRect(-440, 208, 880, 3); [['five', 3.31], ['hundred', 3.72], ['thousand', 4.11], ['dollars', 4.53]].reduce((x, [w, s]) => { popWord(w, x, 190, 74, t, s, { font: 'serif', color: INK }); return x + measure(w, 74, 'serif') + 34; }, -425); g.restore();
      stamp('REPORTED', 830, 1130, 50, t, 4.62); note('Illustration, not a real cheque', 1570, { alpha: .95 });
    }
    note('Photo: Edgar Meritano, CC BY-SA 3.0', 1840, t >= 1.7 && t < 3.02 ? { color: PAPER, alpha: 1 } : {});
  }],
  [5.5, t => { // The movie made five hundred and eighty-five million.
    const ink = { color: INK }, base = 1400; fill(CREAM); waves(t, '#c79a3a', .4);
    line([['The', 5.56, ink], ['movie', 5.62, { ...ink, font: 'serif', k: 1.18 }], ['made', 5.89, ink]], 540, 320, 124, t);
    const v = t < 6.13 ? 60 * out(prog(t, 5.5, .6)) : t < 7.31 ? lerp(60, 500, out(prog(t, 6.13, .8))) : lerp(500, 585, out(prog(t, 7.31, .4))), h = v / 585 * 990, x = 400, w = 610, y = base - h;
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); pic(tone.cinemaGold, 1.02, 1010, 480, x + w / 2, 900); g.restore(); g.strokeStyle = '#8a5200'; g.lineWidth = 6; g.strokeRect(x + 3, y + 3, w - 6, h);
    text('$' + Math.round(v), x + w / 2, Math.min(base - 40, y + 230), 228, { font: 'bold', align: 'center', color: INK });
    if (t > 7.88) line([['million', 7.88, bb]], x + w / 2, Math.min(base, y + 390), 110, t);
    g.save(); g.beginPath(); g.rect(0, 0, 390, base); g.clip(); const k = out(prog(t, 5.5, .4)); pic(img.d08, .42, 503, 900, 205, base + 500 * (1 - k)); g.restore(); g.fillStyle = HOT; g.fillRect(50, base, 310, 4);
    text('$0.5M', 205, base - 385, 100, { font: 'bold', align: 'center', color: HOT }); text('his reported pay', 205, base + 58, 40, { font: 'bold', align: 'center', color: INK }); text('worldwide box office', x + w / 2, base + 58, 40, { font: 'bold', align: 'center', color: INK });
    note('At true scale, his bar is under one pixel', 1530, { color: INK, alpha: .85 }); note('Photos: Edgar Meritano, CC BY-SA 3.0; Pexels', 1840, { color: INK });
  }],
  [8.75, t => { // So his next deals got smarter. He took a slice of the money.
    glow('#2350c8', '#081233', 900, 1250); waves(t, '#8fb0ff', .2);
    if (t < 10.78) { const u = t - 8.75; line([['So', 8.81], ['his', 8.94], ['next', 9.08], ['deals', 9.38], ['got', 9.72]], 540, 290, 98, t); big('smarter', 540, 570, fit('smarter', 1000, 'serif'), t, 9.9, { font: 'serif', shadow: '#0a1a50' });
      pic(img.d12, .87 + u * .012, 640, 0, 540, 505, { shadow: 'rgba(4,8,30,.7)' }); fade(1560, 1900, '#050b20'); note('Photo (2012): Paul Bird, CC BY 2.0'); return; }
    const p = out(prog(t, 11.15, .4)), cx = 500, cy = 950, R = 385, a0 = -1.42, a1 = -.12, m = (a0 + a1) / 2;
    line([['He', 10.8], ['took', 10.93], ['a', 11.1], ['slice', 11.15, { font: 'serif', k: 1.4, color: GOLD }]], 540, 350, 124, t);
    g.save(); g.shadowColor = 'rgba(2,6,30,.7)'; g.shadowBlur = 60; g.shadowOffsetY = 24; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, a1, a0 + Math.PI * 2); g.closePath(); g.fillStyle = gold(cy - R, cy + R); g.fill(); g.restore();
    g.save(); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, a1, a0 + Math.PI * 2); g.closePath(); g.clip(); rosette(cx, cy, R * .97, t, '#7a4300', .55, 12, 18); g.restore();
    text("the film's", cx - 90, cy + 120, 88, { font: 'bold', color: INK, align: 'center' }); text('money', cx - 90, cy + 210, 88, { font: 'bold', color: INK, align: 'center' });
    const d = 105 * p, X = cx + Math.cos(m) * d, Y = cy + Math.sin(m) * d, r2 = R * (1 + .16 * p); g.save(); g.shadowColor = 'rgba(2,6,30,.8)'; g.shadowBlur = 50; g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, r2, a0, a1); g.closePath(); g.fillStyle = HOT; g.fill(); g.shadowColor = 'transparent'; g.clip(); pic(img.d12, .235, 605, 700, X + Math.cos(m) * r2 * .64, Y + Math.sin(m) * r2 * .64 + 5); g.restore();
    g.beginPath(); g.moveTo(X, Y); g.arc(X, Y, r2, a0, a1); g.closePath(); g.strokeStyle = PAPER; g.lineWidth = 7; g.stroke();
    line([['of', 11.62, wb], ['the', 11.75, wb], ['money', 11.82, gb]], 540, 1480, 116, t, .42); note('Illustration, not his real share', 1580, { alpha: .95 }); note('Photo (2012): Paul Bird, CC BY 2.0');
  }],
  [12.5, t => { // Endgame reportedly paid him seventy-five million. Most of it from that slice.
    const u = t - 12.5; fill('#0a0706'); g.save(); g.globalCompositeOperation = 'lighter'; for (const [x, a] of [[160, .2], [930, -.22]]) { g.save(); g.translate(x, -60); g.rotate(-a + .03 * Math.sin(t * 1.4)); const l = g.createLinearGradient(0, 0, 0, 1700); l.addColorStop(0, 'rgba(255,170,60,.42)'); l.addColorStop(1, 'rgba(255,120,20,0)'); g.fillStyle = l; g.beginPath(); g.moveTo(-30, 0); g.lineTo(30, 0); g.lineTo(360, 1700); g.lineTo(-360, 1700); g.fill(); g.restore(); } g.restore();
    if (t < 14.12) { big('Endgame', 540, 600, fit('Endgame', 990, 'bold'), t, 12.52, { shadow: '#a24a00' }); text('2019', 540, 335, 120, { font: 'num', align: 'center', color: PAPER });
      const z = .97 + u * .02; pic(img.d19, z, 640, 405, 540, 1010 , { shadow: 'rgba(255,150,40,.35)' }); fade(1200, 1345, '#0a0706'); line([['reportedly', 13.16, wb], ['paid', 13.74, wb], ['him', 14.02, wb]], 540, 1440, 104, t, .42); note('Downey in August 2019', 1560, { alpha: .9 }); note('Photo: nagi usano, CC BY-SA 2.0'); return; }
    const base = 1430, x = 60, w = 300, U = 12.2, most = t >= 15.8; line([['Endgame', 12.56, { font: 'bold' }], ['reportedly', 13.16], ['paid', 13.74], ['him', 14.02]], 540, 320, 78, t);
    const n = t < 14.59 ? '$70M' : '$75M'; big(n, 702, 640, 248, t, 14.14, { shadow: '#a24a00' });
    const p1 = out(prog(t, 14.16, .35)), p2 = out(prog(t, 14.62, .5)), h1 = 20 * U * p1, h2 = 55 * U * p2;
    g.fillStyle = most ? '#7d1015' : HOT; g.fillRect(x, base - h1, w, h1); if (p1 > .9) { text('$20M', x + w / 2, base - 112, 100, { font: 'bold', align: 'center' }); text('salary', x + w / 2, base - 48, 52, { font: 'bold', align: 'center' }); }
    if (p2) { g.save(); if (most) { g.shadowColor = '#ffb52e'; g.shadowBlur = 40 + 20 * Math.sin(t * 9); } g.fillStyle = gold(base - h1 - 8 - h2, base - h1 - 8); g.fillRect(x, base - h1 - 8 - h2, w, h2); g.restore(); g.save(); g.beginPath(); g.rect(x, base - h1 - 8 - h2, w, h2); g.clip(); rosette(x + w / 2, base - h1 - 340, 300, t, '#7a4300', .4, 9, 14); g.restore(); if (p2 > .8) { text('$55M', x + w / 2, base - h1 - 350, 100, { font: 'bold', align: 'center', color: INK }); text('his slice', x + w / 2, base - h1 - 280, 56, { font: 'bold', align: 'center', color: INK }); } }
    pic(img.d19, .72, 80, 405, 372, 945, { shadow: 'rgba(255,150,40,.35)' }); const l = g.createLinearGradient(0, 1060, 0, 1190); l.addColorStop(0, 'rgba(10,7,6,0)'); l.addColorStop(1, 'rgba(10,7,6,1)'); g.fillStyle = l; g.fillRect(366, 1060, W, 131); g.fillStyle = '#0a0706'; g.fillRect(366, 1190, W, H - 1190); g.fillRect(0, base, W, H - base);
    line([['Most', 15.83, wb], ['of', 16.11, wb], ['it', 16.19, wb]], 710, 1290, 96, t, .42); line([['from', 16.29, wb], ['that', 16.5, wb], ['slice', 16.69, gb]], 710, 1420, 96, t, .42); if (t < 15.8) line([['million', 14.96, gb]], 710, 1330, 120, t);
    note('Reported by Forbes. Not confirmed by Marvel', 1530, { alpha: .95 }); note('Photo: nagi usano, CC BY-SA 2.0');
  }],
  [17.75, t => { // Now he's back, as the villain. For two movies, reportedly well over eighty million.
    const u = t - 17.75;
    if (t < 20.55) { const v = t >= 18.8; if (v) { g.fillStyle = VIL; g.fillRect(0, 0, W, H); rosette(540, 1000, 950, t, LIME, .3, 11, 9); } else { fill('#0b0b0d'); waves(t, PAPER, .12); }
      line([['Now', 17.81], ["he's", 18.04]], v ? OFF : 540, 310, 120, t); if (!v) big('back', 540, 620, 440, t, 18.22, { font: 'bold', color: PAPER }); line([['as', 18.62], ['the', 18.77]], t >= 18.6 ? (v ? 540 : OFF) : OFF, 300, 100, t);
      if (v) big('villain', 540, 610, fit('villain', 1000, 'goth'), t, 18.8, { font: 'goth', color: INK });
      pic(v ? tone.d26V : img.d26a, .87 + u * .012, 640, 0, 540, 575, { shadow: v ? 'rgba(0,30,10,.7)' : 'rgba(0,0,0,.8)' }); fade(1500, 1880, v ? '#032611' : '#050506');
      if (t > 19.58) { line([['For', 19.58, wb]], 215, 1500, 110, t); [19.71, 19.95].forEach((s, i) => { const p = out(prog(t, s, .25)); if (!p) return; const x = 470 + i * 330, y = 1462 + 260 * (1 - p); g.save(); g.translate(x, y); g.rotate(i ? .05 : -.05); g.fillStyle = CREAM; g.fillRect(-145, -92, 290, 184); g.fillStyle = '#04391a'; for (const X of [-145, 145]) { g.beginPath(); g.arc(X, 0, 24, 0, 7); g.fill(); } text('MOVIE', 0, -26, 40, { font: 'num', align: 'center', color: INK }); text(String(i + 1), 0, 66, 104, { font: 'bold', align: 'center', color: VIL }); g.restore(); }); }
      note('Photo (May 2026): PhilipRomano, CC BY-SA 4.0'); return; }
    glow('#35d46d', '#06401d', 900, 1250); rosette(540, 1000, 900, t, '#eaffb8', .3, 11, 9);
    line([['reportedly', 20.62], ['well', 21.18, { font: 'serif', k: 1.18 }], ['over', 21.51, { font: 'serif', k: 1.18 }]], 540, 320, 112, t);
    const done = t >= 21.78, n = done ? 80 : Math.floor(80 * prog(t, 20.55, 1.23)), s = fit('$80M+', 1000); if (done) big('$80M+', 540, 645, s, t, 21.78, { color: PAPER, shadow: '#04391a' }); else text('$' + n + 'M', 540, 645, s, { font: 'bold', align: 'center', color: 'rgba(243,243,236,.75)' });
    pic(img.d26b, .87 + (t - 20.55) * .012, 640, 0, 540, 640, { shadow: 'rgba(0,40,15,.75)' }); fade(1540, 1880, '#03200e');
    chip('for two movies', 540, 1500, 72, INK, PAPER); note('Reported by Variety, July 2024', 1590, { alpha: 1 }); note('Photo (May 2026): PhilipRomano, CC BY-SA 4.0');
  }],
  [23, t => { // Plus private jets, and his own trailer camp.
    const u = t - 23;
    if (t < 24.22) { const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, '#8d1522'); l.addColorStop(.45, '#ef6a2b'); l.addColorStop(.75, '#ffc55a'); l.addColorStop(1, '#a34a12'); g.fillStyle = l; g.fillRect(0, 0, W, H); g.fillStyle = '#fff0b8'; g.beginPath(); g.arc(540, 1010, 400, 0, 7); g.fill();
      for (let i = 0; i < 26; i++) { const y = 700 + hash(i) * 800, L = 120 + hash(i + 50) * 380, X = W + 400 - ((u * (900 + hash(i + 9) * 1400) + hash(i + 20) * 1900) % 1900); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(X, y, L, 5); }
      line([['Plus', 23.06], ['private', 23.26]], 540, 370, 130, t); big('jets', 540, 700, 420, t, 23.62, { font: 'serif', color: PAPER, shadow: 'rgba(90,10,0,.5)' });
      const p = out(prog(t, 22.9, .6)), w = 1040; g.save(); g.translate(540 - 900 * (1 - p) + u * 22, 1060 - u * 20); g.rotate(-.09); g.shadowColor = 'rgba(80,20,0,.45)'; g.shadowBlur = 40; g.shadowOffsetY = 50; g.imageSmoothingQuality = 'high'; g.drawImage(img.jet, -w / 2, -w * .16, w, w * img.jet.height / img.jet.width); g.restore();
      chip('stock photo', 540, 1470, 56, INK, PAPER); note('Photo: Jeffry Surianto, Pexels', 1840, { alpha: 1 }); return; }
    fill('#05060f'); const z = .64 + (t - 24.22) * .02; pic(img.camp, z, 1230, 930, 540, 1010); fade(620, 430, '#111a3f'); fade(1380, 1560, '#05060f');
    line([['and', 24.26], ['his', 24.41], ['own', 24.55, { font: 'serif', k: 1.2, color: GOLD }]], 540, 330, 130, t); line([['trailer', 24.8, gb], ['camp', 25.18, gb]], 540, 520, 150, t, .42);
    chip('stock photo', 540, 1470, 56, PAPER, INK); note('Not his actual trailers. Perks reported by Variety', 1575, { alpha: .95 }); note('Photo: Dllu, CC BY-SA 4.0');
  }],
  [26, t => { // Iron Man built the suit. Downey built the deal.
    const u = t - 26;
    if (t < 27.55) { glow('#5b6b7d', '#0c1118', 900, 1200); waves(t, '#c8d6e6', .18); line([['Iron', 26.06, { font: 'bold' }], ['Man', 26.37, { font: 'bold' }], ['built', 26.69], ['the', 26.89]], 540, 290, 108, t); big('suit', 540, 690, 450, t, 26.93, { color: '#e9f0f7', shadow: '#1a2430' });
      pic(tone.d14S, .97 + u * .015, 560, 42, 540, 600, { shadow: 'rgba(5,10,18,.8)' }); fade(1500, 1800, '#070a0f'); note('Photo (2014): Gage Skidmore, CC BY-SA 2.0'); return; }
    glow('#8d0f16', '#1f0204', 900, 1200); rosette(540, 1000, 900, t, GOLD, .4, 12, 16); line([['Downey', 27.6, { font: 'bold' }], ['built', 28.0], ['the', 28.25]], 540, 275, 112, t);
    big('deal', 540, 740, fit('deal', 890), t, 28.33, { shadow: '#c25a00', soft: 50 }); pic(img.d26c, .87 + (t - 27.55) * .012, 640, 0, 540, 660, { shadow: 'rgba(20,0,0,.85)' }); fade(1540, 1860, '#1a0203');
    note('Photo (May 2026): PhilipRomano, CC BY-SA 4.0');
  }],
];
const enter = { 5.5: ['blocks', .3], 8.75: ['threshold', .35], 12.5: ['blocks', .3], 17.75: ['blocks', .3], 23: ['threshold', .3], 26: ['blocks', .3] };
const hits = [1.7, 3.02, 9.9, 10.78, 14.12, 18.8, 20.55, 21.78, 24.22, 27.55, 28.33], bright = [5.5, 23];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([get('camp', 'photos/camp.jpg'), get('cinema', 'photos/cinema.jpg'), ...['d08', 'd12', 'd19', 'd26a', 'd26b', 'd26c', 'jet'].map(k => get(k, `photos/${k}.webp`)), get('d14', 'photos/downey.webp')]);
  tone.cinemaGold = duo(img.cinema, '#a86400', '#ffe08a', 1.2, .25); tone.d26V = duo(img.d26a, '#02180a', '#c9ff8f', 1.35, .05); tone.d14S = duo(img.d14, '#0a0f16', '#eaf2fa', 1.35, .1);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
