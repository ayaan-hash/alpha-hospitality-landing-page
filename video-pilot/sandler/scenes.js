// "Sandler out-earned Cruise": 27.5 s vertical Short. Pop-art comic look: sunbursts, halftone dots, sticker cut-outs.
// Words sit on the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 27.5, FPS = 24, SKY = '#18b4f2', DEEP = '#0879c4', SUN = '#ffe01c', GOLD = '#ffb800', HOT = '#ff3b2f', GRASS = '#12a150', LIME = '#b9f227';
const A = layer(), B = layer(), img = {}, stick = {}, tone = {};
const yb = { box: SUN, color: INK, font: 'bold' }, wb = { box: PAPER, color: INK, font: 'bold' }, bb = { box: INK, font: 'bold' }, rb = { box: HOT, font: 'bold' };

// ---------- pop-art kit ----------
function rays(c1, c2, x, y, rot, n = 14) {
  fill(c1); g.fillStyle = c2; for (let i = 0; i < n; i++) { const a = rot + i / n * Math.PI * 2, b = a + Math.PI / n; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 2600, y + Math.sin(a) * 2600); g.lineTo(x + Math.cos(b) * 2600, y + Math.sin(b) * 2600); g.fill(); }
}
function half(c, y0, y1, step = 44, k = 1, alpha = 1) { // halftone: dots grow from y0 to y1
  g.save(); g.fillStyle = c; g.globalAlpha = alpha; const s = Math.sign(y1 - y0); let r = 0;
  for (let y = y0; s * (y1 - y) >= 0; y += s * step / 2, r++) { const q = step * .72 * k * Math.min(1, Math.abs(y - y0) / Math.abs(y1 - y0)); for (let x = r % 2 ? 0 : step / 2; x < W + step; x += step) { g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); } }
  g.restore();
}
function pop(s, x, y, size, { color = SUN, edge = INK, w = .13, rot = 0, drop = .07, dropc = INK, align = 'center', font = 'bold', k = 1 } = {}) { // comic lettering: thick outline and a hard drop shadow
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); setFont(font, size); g.textAlign = align; g.lineJoin = 'round'; g.lineWidth = size * w;
  const d = size * drop; g.strokeStyle = g.fillStyle = dropc; for (let i = 4; i > 0; i--) g.strokeText(s, d * i / 4, d * i / 4); g.strokeStyle = edge; g.strokeText(s, 0, 0); g.fillStyle = color; g.fillText(s, 0, 0); g.restore();
}
function slam(s, x, y, size, t, t0, o = {}) { if (t >= t0) pop(s, x, y, size, { ...o, k: 1.25 - .25 * out(prog(t, t0, .26)) }); }
// Heads: centre x, hair top and chin as fractions of the picture.
const HEAD = { ber24: [.5, .045, .66], jk33: [.47, .05, .47], sp24: [.55, .11, .465], walk11: [.45, .03, .56], wah: [.57, .14, .51], sj8588: [.54, .1, .53] };
function person(id, x, y, h, { rot = 0, shadow = 'rgba(0,0,0,.35)' } = {}) { // head centred on (x, y), h pixels from hair to chin
  const m = img[id], s = stick[id], [fx, a, b] = HEAD[id], k = h / ((b - a) * m.height); g.save(); g.translate(x, y); g.rotate(rot); g.imageSmoothingQuality = 'high';
  g.shadowColor = shadow; g.shadowBlur = 0; g.shadowOffsetX = 22; g.shadowOffsetY = 18; g.drawImage(s, -fx * m.width * k - PAD * k, -(a + b) / 2 * m.height * k - PAD * k, s.width * k, s.height * k); g.restore();
}
const PAD = 40;
function sticker(m, r = 15) { // cut-out with a white die-cut edge
  const s = layer(m.width + PAD * 2, m.height + PAD * 2), o = layer(s.width, s.height);
  drawTo(o, () => { for (let i = 0; i < 28; i++) g.drawImage(m, PAD + Math.cos(i / 28 * 2 * Math.PI) * r, PAD + Math.sin(i / 28 * 2 * Math.PI) * r); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, o.width, o.height); });
  return drawTo(s, () => { g.drawImage(o, 0, 0); g.drawImage(m, PAD, PAD); });
}
function pic(m, k, fx, fy, sx = 540, sy = 960) { g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * m.width * k, sy - fy * m.height * k, m.width * k, m.height * k); }
function print(m, x, y, w, h, k, fx, fy, rot = 0) { // photo print with a white border, tilted
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = INK; g.fillRect(-w / 2 + 2, -h / 2 + 2, w + 20, h + 20); g.fillStyle = '#fff'; g.fillRect(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36); g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.clip(); pic(m, k, fx, fy, 0, 0); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, c = '5,7,10') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function note(s, y = 1840, o = {}) { const z = y < 1800 ? 32 : 24, w = measure(s, z, 'mono'); g.fillStyle = 'rgba(5,7,10,.72)'; g.fillRect(540 - w / 2 - 18, y - z, w + 36, z * 1.42); text(s, 540, y, z, { font: 'mono', align: 'center', ...o }); }
function label(s, x, y, size, { box = INK, color = PAPER, rot = 0 } = {}) { const w = measure(s, size, 'bold'); g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = box; g.fillRect(-w / 2 - size * .3, -size * .95, w + size * .6, size * 1.32); text(s, 0, 0, size, { font: 'bold', align: 'center', color }); g.restore(); }
function badge(s, x, y, r, c, t, t0) { // starburst rank badge
  if (t < t0) return; const k = 1.4 - .4 * out(prog(t, t0, .28)); g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-.12); g.beginPath(); for (let i = 0; i < 32; i++) { const q = i % 2 ? r : r * 1.2, a = i / 32 * Math.PI * 2; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.lineWidth = 14; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(); g.fillStyle = c; g.fill(); text(s, 0, r * .33, r * .98, { font: 'bold', align: 'center', color: INK }); g.restore();
}
function floor(c, y = 1545) { g.fillStyle = INK; g.fillRect(0, y - 14, W, 14); g.fillStyle = c; g.fillRect(0, y, W, H - y); half('rgba(5,7,10,.16)', y + 10, H, 44); } // solid base that hides the lower edge of a cut-out
function bill(x, y, s, rot, sq) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s * sq); g.fillStyle = INK; g.fillRect(-126, -61, 252, 122); g.fillStyle = '#c9f2b2'; g.fillRect(-120, -55, 240, 110); g.strokeStyle = GRASS; g.lineWidth = 6; g.strokeRect(-106, -42, 212, 84); g.fillStyle = GRASS; g.beginPath(); g.arc(0, 0, 32, 0, 7); g.fill(); text('$', 0, 17, 48, { font: 'bold', align: 'center', color: '#c9f2b2' }); g.restore(); }
function rain(t, n, seed, s = 1) { for (let i = 0; i < n; i++) { const v = 420 + hash(seed + i) * 420, y = (hash(seed + i * 3.1) * 2200 + t * v) % 2200 - 140; bill(hash(seed + i * 7.7) * W + Math.sin(t * 2 + i) * 40, y, s * (.75 + hash(seed + i * 2.3) * .6), Math.sin(t * 1.7 + i * 2) * .7, .45 + .55 * Math.abs(Math.cos(t * 3 + i))); } }
function slate(title, year, x, y, w, rot, c, clap) { // film clapperboard; plain lettering, not a logo
  g.save(); g.translate(x, y); g.rotate(rot); const h = w * .5; g.fillStyle = INK; g.fillRect(-w / 2 - 10, -10, w + 20, h + 20); g.fillStyle = c; g.fillRect(-w / 2, 0, w, h); const f = Math.min(w * .15, 100 * w * .88 / measure(title, 100, 'bold')); text(title, 0, h * .55, f, { font: 'bold', align: 'center', color: INK }); text(year, 0, h * .84, w * .085, { font: 'mono', align: 'center', color: INK });
  g.translate(-w / 2, -8); g.rotate(-.32 * clap); g.fillStyle = INK; g.fillRect(-10, -w * .13, w + 20, w * .13); g.fillStyle = PAPER; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(w * (.04 + i * .2), -10); g.lineTo(w * (.14 + i * .2), -10); g.lineTo(w * (.19 + i * .2), -w * .12); g.lineTo(w * (.09 + i * .2), -w * .12); g.fill(); } g.restore();
}
function coin(m, fx, fy, k, x, y, r, c) { g.save(); g.beginPath(); g.arc(x, y, r + 16, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(x, y, r + 8, 0, 7); g.fillStyle = c; g.fill(); g.beginPath(); g.arc(x, y, r - 4, 0, 7); g.clip(); g.fillStyle = c; g.fillRect(x - r, y - r, r * 2, r * 2); pic(m, k, fx, fy, x, y); g.restore(); }

const raw = [
  [0, t => { // Thumbnail, then: The highest-paid actor of 2025...
    rays(SKY, '#4cc9fa', 560, 800, t * .05); half(DEEP, 900, 1900, 48, 1, .55);
    person('ber24', 560, 785 - t * 3, 850 + t * 14); floor(DEEP);
    pop('#1 PAID?!', 505, 330, 200, { color: '#fff', rot: -.035 }); pop('$48M', 540, 1400, 370, { rot: -.03 });
    if (t >= .89) { const w = [['actor', .89], ['of', 1.27], ['2025', 1.4]]; g.fillStyle = INK; g.fillRect(0, 1424, W, 122); line([['highest-paid', .85, { font: 'bold', color: SUN }], ...w.map(([s, q]) => [s, q, { font: 'bold' }])], 540, 1508, 80, t, .26); }
    note('Forbes estimate, 2025 earnings. Photo: Elena Ternovaja, CC BY-SA 3.0');
  }],
  [2.35, t => { // isn't Tom Cruise.
    const u = t - 2.35; pic(tone.cruiseR, 1.12 + u * .03, .55, .33, 540, 700); shade(0, 420, .75, 0, '70,0,0'); shade(1050, 1500, 0, .9, '70,0,0'); g.fillStyle = 'rgba(70,0,0,.9)'; g.fillRect(0, 1499, W, 421);
    line([["isn't", 2.38, wb]], 540, 330, 130, t); slam('TOM', 540, 1290, 250, t, 2.68, { color: '#fff' }); slam('CRUISE', 540, 1500, 250, t, 3.03, { color: '#fff' });
    if (t > 3.35) { const p = out(prog(t, 3.35, .2)); g.lineCap = 'round'; stroke([[110, 1470], [970, 1160]], p, INK, 58); stroke([[110, 1470], [970, 1160]], p, SUN, 34); g.lineCap = 'butt'; }
    note('Photo: Luis Ochea, CC BY-SA 4.0');
  }],
  [3.8, t => { // It's Adam Sandler.
    const u = t - 3.8; rays(SUN, GOLD, 540, 850, -.1 + t * .06); half(HOT, 1000, 1900, 48, 1, .8); line([["It's", 3.8, bb]], 540, 330, 130, t);
    person('jk33', 540, 770 + 700 * (1 - out(prog(t, 3.72, .35))), 700 + u * 26, { rot: .02 }); slam('ADAM', 540, 1260, 270, t, 4.11, { color: '#fff', rot: -.03 }); slam('SANDLER', 540, 1475, 228, t, 4.47, { color: SUN, rot: -.03 });
    note('Photo: Bryan Berlin, CC BY-SA 4.0');
  }],
  [5.25, t => { // Forbes estimates he made...
    const u = t - 5.25; rays(HOT, '#ff5a3c', 540, 1000, t * .05); half(SUN, 700, 150, 44, .8, .9); print(img.fans, 540, 900, 900, 860, 1.12 + u * .05, .42, .42, -.03 + u * .01);
    line([['Forbes', 5.31, bb], ['estimates', 5.68, yb]], 540, 380, 118, t, .42); line([['he', 6.19, wb], ['made', 6.31, wb]], 540, 1485, 110, t, .42); note('Sandler with fans, London, 2025. Photo: Raph_PH, CC BY 4.0');
  }],
  [6.5, t => { // forty-eight million dollars that year.
    const u = t - 6.5; rays(GRASS, '#19b862', 540, 900, t * .06); rain(t, 14, 3, .9); person('sp24', 540, 910, 680 + u * 16, { rot: Math.sin(u * 3) * .012 }); shade(1250, 1550, 0, .85, '0,50,20'); g.fillStyle = 'rgba(0,50,20,.85)'; g.fillRect(0, 1549, W, 371);
    const v = Math.round(48e6 * out(prog(t, 6.5, .7))), s = '$' + v.toLocaleString('en-US'); pop(s, 540, 440, 168, { rot: -.03, k: t > 7.15 ? 1.12 - .12 * out(prog(t, 7.15, .3)) : 1 });
    line([['$48', 6.53, yb], ['million', 7.19, wb], ['that', 8.12, wb], ['year', 8.31, wb]], 540, 1440, 104, t, .42); note('Forbes estimate, 2025 earnings, after fees', 1522); note('Photo: Elena Ternovaja, CC BY-SA 3.0');
  }],
  [9, t => { // Tom Cruise? Forty-six.
    const u = t - 9; pic(tone.cruiseB, 1.02 + u * .025, .42, .5, 500, 960); shade(900, 1560, 0, .92, '4,20,60'); g.fillStyle = 'rgba(4,20,60,.92)'; g.fillRect(0, 1559, W, 361); half(SUN, 420, 0, 40, .75, .95);
    line([['Tom', 9.06, bb], ['Cruise?', 9.33, bb]], 540, 330, 130, t, .42); badge('#2', 200, 1010, 120, SUN, t, 9.45); slam('$46M', 540, 1390, 390, t, 9.8, { color: '#fff', rot: -.03 }); if (t > 10.35) label('$2M behind', 540, 1515, 72, { box: SUN, color: INK }); note('Forbes estimate, 2025. Photo: Gabriel Hutchinson, CC BY-SA 4.0');
  }],
  [11, t => { // Mark Wahlberg came third, and Scarlett Johansson fourth.
    const s = inout(prog(t, 12.55, .32)), x = lerp(W + 90, 540, s);
    rays('#ff8a00', '#ffa326', 400, 850, t * .05); half('#c23c00', 1000, 1900, 48, 1, .7); person('wah', lerp(500, 235, s), lerp(800, 780, s), lerp(620 + (t - 11) * 14, 440, s));
    if (s === 0) { slam('$44M', 540, 1385, 330, t, 11.94, { rot: -.03 }); badge('#3', 880, 560, 120, SUN, t, 11.94); }
    if (s > 0) { g.save(); g.beginPath(); g.moveTo(x + 60, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(x - 60, H); g.clip(); rays('#7b2ff2', '#9150ff', 800, 850, -t * .05); half('#3a0a96', 1000, 1900, 48, 1, .8); person('sj8588', x + 275, 800, 460 + Math.max(0, t - 12.6) * 8); g.restore(); floor('#3a0a96', 1545); g.save(); g.beginPath(); g.rect(0, 0, x - 40, H); g.clip(); floor('#c23c00', 1545); g.restore(); stroke([[x + 60, 0], [x - 60, H]], 1, INK, 26); stroke([[x + 60, 0], [x - 60, H]], 1, '#fff', 12);
      pop('$44M', 262, 1310, 185, { rot: -.03 }); badge('#3', 250, 455, 78, SUN, t, 12.5); slam('$43M', 815, 1310, 185, t, 13.92, { rot: -.03 }); badge('#4', 830, 455, 78, '#e9d9ff', t, 13.92); }
    const cy = 1475; if (t < 12.6) line([['Mark', 11.06, bb], ['Wahlberg', 11.3, bb]], 540, 330, 118, t, .42), line([['came', 11.75, wb], ['third', 11.94, yb]], 540, cy + 45, 104, t, .42);
    else { line([['Wahlberg', 12, bb]], 262, 1420, 70, t); line([['Scarlett', 12.79, bb]], 812, 1420, 70, t); line([['Johansson', 13.24, bb]], 806, 1515, 70, t); }
    note(t < 12.6 ? 'Forbes estimate, 2025. Photo (2014): Eva Rinaldi, CC BY-SA 2.0' : 'Forbes estimates, 2025. Photos: Eva Rinaldi; Harald Krichel');
  }],
  [15, t => { // So how does Sandler do it?
    rays(SKY, '#4cc9fa', 540, 700, t * .05); half(DEEP, 1000, 1900, 48, 1, .6);
    const rows = [['Adam Sandler', 48, SUN, img.ber24, .5, .37, .2], ['Tom Cruise', 46, PAPER, img.cruise, .55, .33, .19], ['Mark Wahlberg', 44, PAPER, img.wah, .57, .33, .3], ['Scarlett Johansson', 43, PAPER, img.sj8588, .54, .32, .21]];
    rows.forEach(([n, v, c, m, fx, fy, k], i) => { const p = out(prog(t, 14.9 + i * .07, .35)), y = 660 + i * 228, hot = i === 0, xx = (1 - p) * (i % 2 ? 1200 : -1200); g.save(); g.translate(xx, 0); g.fillStyle = INK; g.fillRect(150, y - 74, 850, 172); g.fillStyle = c; g.fillRect(142, y - 84, 850, 168); text(n, 280, y - 4, Math.min(56, 100 * 385 / measure(n, 100, 'bold')), { font: 'bold', color: INK }); text('#' + (i + 1), 280, y + 56, 46, { font: 'num', color: INK }); text('$' + v + 'M', 970, y + 32, 96, { font: 'bold', align: 'right', color: hot ? HOT : INK }); coin(m, fx, fy, k * (hot ? 1.05 : 1), 155, y, 92, hot ? HOT : SKY); g.restore(); });
    line([['So', 15.06, bb], ['how', 15.19, bb], ['does', 15.39, bb]], 540, 330, 110, t, .42); line([['Sandler', 15.53, yb], ['do', 15.94, wb], ['it?', 16.19, wb]], 540, 480, 110, t, .42); note('Forbes estimates, 2025 earnings after fees', 1530);
  }],
  [16.4, t => { // Netflix.
    const u = t - 16.4; rays('#7b2ff2', '#9150ff', 540, 760, t * .09); half(INK, 1000, 1900, 48, 1, .6); person('walk11', 540, 830 + 500 * (1 - out(prog(t, 16.3, .3))), 760 + u * 22, { rot: -.015 }); floor('#3a0a96'); slam('Netflix.', 540, 1430, 320, t, 16.44, { rot: -.04 }); note('Photo (2011): Angela George, CC BY-SA 3.0');
  }],
  [17.75, t => { // Forbes points to his long-term deal there.
    const u = t - 17.75; pic(img.sign, 1.08 + u * .04, .5, .36, 560, 760); shade(0, 620, .85, 0); shade(1080, 1560, 0, .9); g.fillStyle = 'rgba(5,7,10,.9)'; g.fillRect(0, 1559, W, 361); half(SUN, 1500, 1920, 44, .9, 1);
    line([['Forbes', 17.81, wb], ['points', 18.13, wb], ['to', 18.5, wb], ['his', 18.61, wb]], 540, 330, 100, t, .42); slam('long-term', 540, 1195, 170, t, 18.75, { color: '#fff', rot: -.03 }); slam('DEAL', 540, 1480, 300, t, 19.36, { rot: -.03 }); note('Signing autographs, London, 2025. Photo: Raph_PH, CC BY 4.0');
  }],
  [20.25, t => { // It pays him every year,
    const u = t - 20.25; rays(GRASS, '#19b862', 540, 1000, t * .06); half(LIME, 700, 150, 44, .8, .8); print(img.stage, 540, 740, 900, 600, 3.0 + u * .08, .47, .24, .02);
    line([['It', 20.31, bb], ['pays', 20.4, yb], ['him', 20.75, bb]], 540, 370, 120, t, .42);
    ['2023', '2024', '2025'].forEach((y, i) => { const k = out(prog(t, 20.8 + i * .13, .25)); if (!k) return; g.save(); g.translate(215 + i * 325, 1200 + 400 * (1 - k)); g.rotate((i - 1) * .04); g.fillStyle = INK; g.fillRect(-134, -134, 290, 320); g.fillStyle = PAPER; g.fillRect(-145, -145, 290, 320); g.fillStyle = HOT; g.fillRect(-145, -145, 290, 84); text(y, 0, -84, 64, { font: 'bold', align: 'center' }); pop('$', 0, 118, 215, { color: LIME }); g.restore(); });
    line([['every', 20.88, wb], ['year', 21.15, wb]], 540, 1510, 104, t, .42); note('On stage in London, 2025. Photo: Raph_PH, CC BY 4.0');
  }],
  [21.8, t => { // no matter what movie he puts out.
    const u = t - 21.8; rays(SUN, GOLD, 540, 1100, -t * .06); half(HOT, 1100, 1920, 48, 1, .85); print(img.jk70, 540, 1120, 640, 640, .66 + u * .02, .5, .33, -.02);
    line([['no', 21.85, bb], ['matter', 22.04, bb], ['what', 22.36, bb], ['movie', 22.56, rb]], 540, 340, 96, t, .42);
    const c = q => t < q ? 1 : clamp(1 - (t - q) / .12); slate('SPACEMAN', '2024', 285, 500 + 700 * (1 - out(prog(t, 21.75, .3))), 440, -.05, '#fff', c(22.15)); slate('HAPPY GILMORE 2', '2025', 790, 515 + 700 * (1 - out(prog(t, 21.85, .3))), 440, .05, LIME, c(22.5));
    line([['he', 22.96, wb], ['puts', 23.11, wb], ['out', 23.43, wb]], 540, 1510, 104, t, .42); note('Photo: Bryan Berlin, CC BY-SA 4.0');
  }],
  [24, t => { // Did you have him at number one?
    const u = t - 24; rays(HOT, '#ff5a3c', 560, 850, t * .05); half(INK, 1000, 1900, 48, 1, .6); rain(t, 8, 70, .8); person('ber24', 540, 850, 760 + u * 12, { rot: .025 }); floor('#8f1008');
    line([['Did', 24.06, bb], ['you', 24.17, bb], ['have', 24.3, bb], ['him', 24.61, bb]], 540, 370, 118, t, .42); line([['at', 24.82, wb]], 250, 1410, 120, t); slam('#1?', 630, 1440, 340, t, 24.98, { rot: -.04 });
    note(t > 26 ? 'Full list and sources in the description' : 'Forbes estimate, 2025 earnings', 1510); note('Photo: Elena Ternovaja, CC BY-SA 3.0');
  }],
];
// Halftone wipe: the next scene arrives as growing dots.
const wipe = { 5.25: .3, 9: .3, 11: .3, 15: .3, 17.75: .3, 20.25: .3, 24: .3 }, STEP = 96;
const scenes = raw.map(([t0, fn], i) => [t0, t => {
  const d = wipe[t0]; if (!d || t >= t0 + d) return fn(t);
  drawTo(B, () => { g.setTransform(1, 0, 0, 1, 0, 0); fn(t); }); raw[i - 1][1](t); g.save(); g.beginPath(); const p = .3 + .7 * prog(t, t0, d);
  for (let y = 0, r = 0; y <= H + STEP; y += STEP / 2, r++) for (let x = r % 2 ? STEP / 2 : 0; x <= W + STEP; x += STEP) { const q = clamp(p * 2 - (i % 2 ? y / H : 1 - y / H)) * STEP * .6; if (q > 0) { g.moveTo(x + q, y); g.arc(x, y, q, 0, 7); } }
  g.clip(); g.drawImage(B, 0, 0); g.restore();
}]);
const enter = {}, hits = [2.35, 3.8, 6.5, 16.4, 21.8], bright = raw.map(s => s[0]);

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, ext) => { const im = new Image(); im.src = `photos/${id}.${ext}`; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...Object.keys(HEAD).map(k => get(k, 'webp')), ...['cruise', 'cruisebw', 'fans', 'sign', 'stage', 'jk70'].map(k => get(k, 'jpg'))]);
  for (const k in HEAD) stick[k] = sticker(img[k]);
  tone.cruiseR = duo(img.cruise, '#3a0006', '#ffd9b8', 1.25, .06); tone.cruiseB = duo(img.cruisebw, '#06235c', '#d9f6ff', 1.15, .05);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
