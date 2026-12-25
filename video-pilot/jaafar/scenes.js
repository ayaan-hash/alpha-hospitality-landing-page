// "His first movie made $1 billion": 26.5 s vertical Short. Cuts sit on a 120 BPM grid, words on the recorded voice (words.json).
// Look: a theatre. Crimson curtain, gold tickets, marquee bulbs. Key text stays above y = 1520.
const DUR = 26.5, FPS = 24, CRIM = '#a30f24', DEEP = '#2a0209', GOLD = '#ffc93c', CREAM = '#fff1cf';
const A = layer(), B = layer(), img = {}, tone = {};
const cap = { color: CREAM }, gb = { box: GOLD, color: DEEP }, cb = { box: CREAM, color: DEEP }, gi = { font: 'serif', k: 1.3, color: GOLD }, OFF = -3000;

// ---------- transitions of its own (these replace the engine's versions) ----------
function drape(x0, x1, sway = 0) { // curtain folds between two x positions
  if (x1 <= x0) return; const n = 9, w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { const x = x0 + i * w, r = g.createLinearGradient(x, 0, x + w, 0), k = .06 * Math.sin(i * 1.7 + sway); r.addColorStop(0, '#4a0510'); r.addColorStop(.38 + k, '#c3162f'); r.addColorStop(.6 + k, '#8e0d20'); r.addColorStop(1, '#3a030b'); g.fillStyle = r; g.fillRect(x - .5, 0, w + 1, H); }
}
function stairs(p) { const k = inout(p < .5 ? p * 2 : 2 - p * 2), w = 545 * k; drape(0, w, p * 5); drape(W - w, W, p * 5); g.fillStyle = GOLD; g.fillRect(w - 8, 0, 8, H); g.fillRect(W - w, 0, 8, H); }
function blocks(src, p) { const n = 9, w = W / n; for (let i = 0; i < n; i++) { const k = out(clamp(p * 1.7 - i / n * .7)); if (k > 0) g.drawImage(src, i * w, 0, w * k, H, i * w, 0, w * k, H); } }
function threshold(src, p) { const r = 1250 * inout(clamp((p - .1) / .9)); g.save(); g.beginPath(); g.arc(540, 900, r, 0, 7); g.clip(); g.drawImage(src, 0, 0); g.restore(); if (p < 1) { g.strokeStyle = GOLD; g.lineWidth = 14; g.beginPath(); g.arc(540, 900, r, 0, 7); g.stroke(); } }

// ---------- pieces ----------
function pic(m, scale, fx, fy, sx = 540, sy = 960, alpha = 1) { g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore(); }
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0); const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, c = '8,2,4') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function floor(y0, y1) { shade(y0, y1, 0, 1); g.fillStyle = 'rgb(8,2,4)'; g.fillRect(0, y1 - 1, W, H - y1 + 1); }
function radial(c, x, y, r1, c2 = 'rgba(0,0,0,0)') { const r = g.createRadialGradient(x, y, 20, x, y, r1); r.addColorStop(0, c); r.addColorStop(1, c2); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function rays(cx, cy, n, spin, c) { g.fillStyle = c; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + spin, b = Math.PI / n; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 2400 * Math.cos(a), cy + 2400 * Math.sin(a)); g.lineTo(cx + 2400 * Math.cos(a + b), cy + 2400 * Math.sin(a + b)); g.fill(); } }
// Jaafar cut-out: face centre (590, 560) and hair top (y = 20) in the 1125 px wide picture.
function jaafar(cx, top, k, glowC = 'rgba(0,0,0,.55)', blur = 50) { g.save(); g.shadowColor = glowC; g.shadowBlur = blur; g.imageSmoothingQuality = 'high'; g.drawImage(img.jaafar, cx - 590 * k, top - 20 * k, 1125 * k, 1501 * k); g.restore(); }
function framed(m, cx, cy, w, h, scale, fx, fy, label, o = {}) { // gold picture frame, image point (fx, fy) at its centre
  g.save(); g.translate(cx, cy); g.rotate(o.rot || 0); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.shadowOffsetY = 14; g.fillStyle = GOLD; g.fillRect(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24 + (label ? 74 : 0)); g.shadowColor = 'transparent';
  g.save(); g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.clip(); pic(m, scale, fx, fy, 0, 0); g.restore(); if (label) text(label, 0, h / 2 + 58, o.size || 46, { font: 'bold', align: 'center', color: DEEP }); g.restore();
}
function note(s, y = 1800, o = {}) { text(s, 540, y, y < 1780 ? 32 : 25, { font: 'mono', align: 'center', color: CREAM, alpha: y < 1780 ? .9 : .65, ...o }); }
function bulbs(x, y, w, h, t, step = 54) { // chasing lights round a sign
  const pts = [], nx = Math.round(w / step), ny = Math.round(h / step); for (let i = 0; i < nx; i++) pts.push([x + i * w / nx, y]); for (let i = 0; i < ny; i++) pts.push([x + w, y + i * h / ny]); for (let i = 0; i < nx; i++) pts.push([x + w - i * w / nx, y + h]); for (let i = 0; i < ny; i++) pts.push([x, y + h - i * h / ny]);
  pts.forEach(([a, b], i) => { const on = (i + Math.floor(t * 8)) % 3 !== 0; g.save(); if (on) { g.shadowColor = GOLD; g.shadowBlur = 24; } g.fillStyle = on ? '#fff3c4' : '#7a4a10'; g.beginPath(); g.arc(a, b, 11, 0, 7); g.fill(); g.restore(); });
}
function ticket(x, y, w, rot, c = GOLD, s = 'ADMIT ONE') {
  const h = w * .46, r = h * .14; g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2); g.lineTo(w / 2, -r); g.arc(w / 2, 0, r, -Math.PI / 2, Math.PI / 2, true); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.lineTo(-w / 2, r); g.arc(-w / 2, 0, r, Math.PI / 2, -Math.PI / 2, true); g.closePath(); g.fillStyle = c; g.fill();
  g.strokeStyle = DEEP; g.globalAlpha = .55; g.lineWidth = w * .008; g.strokeRect(-w * .4, -h * .37, w * .8, h * .74); g.globalAlpha = 1; text(s, 0, w * .045, w * .125, { font: 'bold', align: 'center', color: DEEP }); g.restore();
}
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .28)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 45; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function band(y, h, c = GOLD) { g.fillStyle = c; g.fillRect(0, y, W, h); g.fillStyle = 'rgba(42,2,9,.55)'; g.fillRect(0, y + 14, W, 4); g.fillRect(0, y + h - 18, W, 4); }

const scenes = [
  [0, t => { // His first movie made a billion dollars. (This frame is the thumbnail: nothing animates in.)
    const hit = t >= 1.17, z = 1 + t * .012; drape(0, W, .4);
    if (hit) { fill('#e0a012'); rays(420, 760, 18, t * .12, '#ffcf4a'); } else radial('rgba(255,120,60,.55)', 420, 760, 900);
    framed(img.mj84, 868, 770, 320, 430, .66 * z, 690, 480, '1984', { rot: .05, size: 60 });
    g.save(); g.beginPath(); g.rect(0, 0, W, 1240); g.clip(); jaafar(372, 392, .8 * z, hit ? 'rgba(90,30,0,.6)' : 'rgba(255,190,90,.75)', hit ? 40 : 60); g.restore();
    text('1ST MOVIE', 540, 340, 206, { font: 'bold', align: 'center', color: hit ? DEEP : PAPER });
    const p = hit ? 1 + .06 * (1 - out(prog(t, 1.17, .35))) : 1; g.save(); g.translate(540, 1355); g.scale(p, p); g.translate(-540, -1355); band(1218, 274, hit ? CRIM : GOLD); text('$1 BILLION', 540, 1431, 212, { font: 'bold', align: 'center', color: hit ? CREAM : DEEP }); g.restore();
    if (t > 1.69) popWord('in ticket sales', 540 - measure('in ticket sales', 84, 'bold') / 2, 1610, 84, t, 1.69, { font: 'bold', color: DEEP });
  }],
  [2.75, t => { // This is Jaafar Jackson. Michael Jackson's nephew.
    const u = t - 2.75, two = t >= 4.4; fill(DEEP); radial('#7d1026', 540, 850, 1100); rays(540, 900, 14, t * .05, 'rgba(255,201,60,.05)');
    if (!two) { line([['This', 2.81, cap], ['is', 3.0, cap]], 540, 330, 120, t); framed(img.jaafar_full, 540, 790, 780, 790, .84 + u * .02, 580, 560, null, { rot: -.012 }); g.save(); g.shadowColor = '#000'; g.shadowBlur = 30; line([['Jaafar', 3.14, { font: 'bold', color: GOLD }], ['Jackson', 3.6, { font: 'bold', color: GOLD }]], 540, 1360, 146, t, .24); g.restore(); }
    else { const k = out(prog(t, 4.4, .4));
      line([['Michael', 4.46, cap], ["Jackson's", 4.82, cap]], 540, 330, 118, t, .28); if (t >= 5.38) slam('nephew', 540, 530, 230, t, 5.38, { font: 'serif', color: GOLD });
      framed(img.jaafar_full, lerp(540, 290, k), 960, lerp(780, 430, k), 560, .56, 580, 570, 'Jaafar, 2020', { rot: -.02 }); framed(img.mj84, lerp(1500, 790, k), 960, 430, 560, .78, 690, 470, 'Michael, 1984', { rot: .02 });
      const p = prog(t, 5.2, .45); if (p) { stroke([[290, 1345], [290, 1420], [790, 1420], [790, 1345]], p, GOLD, 8); if (p >= 1) { g.fillStyle = DEEP; g.fillRect(370, 1375, 340, 90); text('uncle + nephew', 540, 1437, 46, { font: 'bold', align: 'center', color: CREAM }); } } }
    note(two ? 'Photos: BBC News Urdu, CC BY 3.0. UPI, public domain' : 'Photo (2020): BBC News Urdu, CC BY 3.0');
  }],
  [6.25, t => { // He'd never acted in a film before. And he got the lead. Playing his uncle.
    if (t < 8.4) { const u = t - 6.25; fill('#0a0d16'); pic(tone.seats, 1.75 + u * .03, 800, 640, 540, 1330); shade(150, 1150, 1, 0, '10,13,22'); g.fillStyle = 'rgb(10,13,22)'; g.fillRect(0, 0, W, 151); floor(1500, 1900);
      line([["He'd", 6.31, cap], ['never', 6.42, gi], ['acted', 6.71, cap]], 540, 330, 124, t, .26); line([['in', 7.08, cap], ['a', 7.18, cap], ['film', 7.21, cap], ['before', 7.6, cap]], 540, 480, 124, t, .28);
      g.save(); g.shadowColor = GOLD; g.shadowBlur = 40; slam('0', 540, 1080, 640, t, 6.42, { color: GOLD }); g.restore(); if (t > 6.7) text('film roles before this', 540, 1210, 72, { font: 'bold', align: 'center', color: CREAM }); note('He had only been on reality TV, as himself', 1420, { alpha: prog(t, 7.2, .2) }); note('Stock photo'); return; }
    if (t < 9.72) { const u = t - 8.4; fill('#07060a'); pic(tone.stage, 1.8, 800, 560, 540, 900, .55); shade(1000, 1500, 0, .9); 
      const c = g.createLinearGradient(0, 0, 0, 1500); c.addColorStop(0, 'rgba(255,240,200,.75)'); c.addColorStop(1, 'rgba(255,201,60,.12)'); g.fillStyle = c; g.beginPath(); g.moveTo(480, -40); g.lineTo(600, -40); g.lineTo(1090, 1560); g.lineTo(-10, 1560); g.fill();
      if (t >= 9.01) { const k = 1.15 - .15 * out(prog(t, 9.01, .25)); text('LEAD', 540, 800, 400 * k, { font: 'bold', align: 'center', color: GOLD }); }
      jaafar(520, 700 + 300 * (1 - out(prog(t, 8.4, .35))), .74 + u * .02, 'rgba(0,0,0,.7)', 60); floor(1330, 1500);
      line([['And', 8.48, cap], ['he', 8.61, cap], ['got', 8.68, cap], ['the', 8.92, cap]], 540, 330, 120, t, .28); note('Jaafar Jackson, 2020. Photo: BBC News Urdu, CC BY 3.0. Stage: stock'); return; }
    const u = t - 9.72; fill('#0b0603'); pic(img.mj92, 2.02 + u * .04, 600, 420, 540, 1070); g.fillStyle = 'rgb(8,2,4)'; g.fillRect(0, 0, W, 225); shade(222, 560, 1, 0); floor(1330, 1740);
    line([['Playing', 9.76, cap], ['his', 10.09, cap]], 540, 330, 126, t, .28); line([['uncle', 10.27, { ...gb, font: 'bold' }]], 540, 1390, 190, t); text('Michael Jackson, 1992', 540, 1505, 56, { font: 'bold', align: 'center', color: CREAM }); note('Photo: Daniele Dalledonne, CC BY-SA 2.0');
  }],
  [11.25, t => { // The movie is called Michael. And it sold more than one billion dollars in tickets.
    if (t < 13.12) { const u = t - 11.25; fill('#0c0306'); pic(tone.theatre, 1.5 + u * .03, 800, 480, 540, 1100); g.fillStyle = 'rgb(8,2,4)'; g.fillRect(0, 0, W, 400); shade(398, 800, 1, 0); floor(1350, 1800);
      line([['The', 11.31, cap], ['movie', 11.37, cap], ['is', 11.73, cap], ['called', 11.88, cap]], 540, 330, 112, t, .3);
      g.save(); g.shadowColor = 'rgba(255,180,60,.7)'; g.shadowBlur = 90; g.fillStyle = CRIM; g.fillRect(70, 560, 940, 520); g.restore(); g.fillStyle = t >= 12.19 ? CREAM : '#8f7d5c'; g.fillRect(115, 605, 850, 430); g.strokeStyle = 'rgba(42,2,9,.25)'; g.lineWidth = 3; [748, 891].forEach(y => { g.beginPath(); g.moveTo(115, y); g.lineTo(965, y); g.stroke(); });
      bulbs(92, 582, 896, 476, t); text('THE MOVIE', 540, 705, 62, { font: 'bold', align: 'center', color: CRIM }); if (t >= 12.19) text('MICHAEL', 540, 885, 196, { font: 'bold', align: 'center', color: DEEP }); if (t > 12.4) text('2026', 540, 1000, 80, { font: 'bold', align: 'center', color: CRIM });
      note('Sign drawn for this video. Stock photo of a theater'); return; }
    fill(CRIM); radial('#e0324a', 540, 800, 1100, CRIM); // tickets rain behind the number
    for (let i = 0; i < 34; i++) { const s = 150 + hash(i) * 170, sp = 420 + hash(i + 50) * 420, y = ((t - 13.12) * sp + hash(i + 99) * 2500) % 2500 - 250, front = 0; ticket(60 + hash(i + 7) * 960, y, s, (hash(i + 3) - .5) * 1.2 + Math.sin(t * 2 + i) * .15, i % 3 ? '#d99a1b' : '#c4521f'); }
    g.fillStyle = 'rgba(42,2,9,.86)'; g.fillRect(0, 200, W, 300); line([['And', 13.12, cap], ['it', 13.23, cap], ['sold', 13.3, cap]], 540, 320, 112, t, .28); line([['more', 13.65, { ...gi, k: 1.25 }], ['than', 13.89, { ...gi, k: 1.25 }]], 540, 450, 112, t, .26);
    const v = t < 14.05 ? Math.floor(999 * prog(t, 13.12, .9)) : 0; g.save(); g.translate(540, 830); g.rotate(-.035); if (t < 14.05) { ticket(0, 0, 1000, 0, GOLD, ''); text('$' + v + 'M', 0, 85, 270, { font: 'bold', align: 'center', color: DEEP }); } else { const k = 1.14 - .14 * out(prog(t, 14.05, .3)); g.scale(k, k); ticket(0, 0, 1000, 0, GOLD, ''); text('$1', 0, 8, 215, { font: 'bold', align: 'center', color: DEEP }); if (t >= 14.4) text('BILLION+', 0, 150, 160, { font: 'bold', align: 'center', color: CRIM }); } g.restore();
    line([['in', 15.35, cb], ['tickets', 15.48, cb]], t >= 15.3 ? 540 : OFF, 1290, 140, t, .4); if (t > 14.6) { g.fillStyle = 'rgba(42,2,9,.86)'; g.fillRect(0, 1375, W, 125); note('About $1.03 billion worldwide', 1430, { alpha: 1 }); note("Ticket sales, not the actor's pay", 1476, { alpha: 1 }); }
  }],
  [16.5, t => { // No biopic had ever done that.
    const u = t - 16.5; fill('#0b0410'); pic(tone.crowd, 1.8 + u * .04, 1100, 560, 540, 1180); shade(0, 1000, .9, 0); floor(1500, 1900);
    slam('NO', 540, 560, 420, t, 16.56, { color: GOLD, glow: '#ff8a00' }); line([['biopic', 16.75, { ...cap, font: 'serif', k: 1.2 }]], 540, 800, 240, t); line([['had', 17.4, cap], ['ever', 17.54, cap], ['done', 17.75, cap], ['that', 18.04, cap]], 540, 990, 116, t, .28);
    if (t > 17) { g.globalAlpha = prog(t, 17, .2); g.fillStyle = CREAM; g.fillRect(110, 1310, 860, 120); text('biopic = a movie about a real person', 540, 1387, 50, { font: 'bold', align: 'center', color: DEEP }); g.globalAlpha = 1; } note('Stock photo of a concert');
  }],
  [18.75, t => { // It passed Oppenheimer, at about nine hundred seventy-five million.
    fill(CREAM); rays(540, 1330, 22, .07 + t * .02, '#fbe5b0'); const ink = { color: DEEP }, base = 1330, un = 640 / 1.03;
    line([['It', 18.81, ink], ['passed', 18.89, { ...it, color: CRIM }]], 540, 320, 120, t, .28); line([['Oppenheimer', 19.26, { color: DEEP, font: 'bold' }]], 540, 465, 150, t);
    const bar = (x, v, lab, m, sc, fx, fy, t0, c, val, vt) => { const p = out(prog(t, t0, .55)), h = v * un * p, y = base - h; g.save(); g.beginPath(); g.rect(x, y, 400, h); g.clip(); g.fillStyle = c; g.fillRect(x, y, 400, h); pic(m, sc, fx, fy, x + 200, base - v * un + 215); shade(base - 260, base - 60, 0, .92, '42,2,9'); g.fillStyle = 'rgba(42,2,9,.92)'; g.fillRect(x, base - 61, 400, 61); if (t >= vt) text(val, x + 200, base - 42, val[0] === '~' ? 92 : 108, { font: 'bold', align: 'center', color: c === GOLD ? GOLD : CREAM }); g.restore(); text(lab, x + 200, base + 62, 44, { font: 'bold', align: 'center', color: DEEP }); };
    bar(110, 1.03, 'Michael, 2026', img.jaafar, .5, 590, 560, 18.75, GOLD, '$1.03B', 19.0); bar(570, .975, 'Oppenheimer, 2023', img.oppenheimer, OPK, OPX, OPY, 19.15, '#8b8170', '~$975M', 20.8);
    const y = base - un; if (t > 19.6) { const p = prog(t, 19.6, .4); g.setLineDash([18, 12]); stroke([[60, y], [60 + 960 * p, y]], 1, CRIM, 6); g.setLineDash([]); if (p >= 1) { g.fillStyle = CRIM; g.fillRect(886, y - 62, 134, 58); text('$1B', 953, y - 17, 48, { font: 'bold', align: 'center' }); } }
    text('Worldwide ticket sales', 540, 1475, 38, { font: 'mono', align: 'center', color: DEEP, alpha: .85 }); note('Photos: BBC News Urdu, CC BY 3.0. J. R. Oppenheimer: US government', 1800, { color: DEEP, alpha: .75 });
  }],
  [23, t => { // Best movie debut ever?
    const u = t - 23, q = t >= 24.05, c = q ? { color: DEEP } : cap, d = { font: 'serif', k: 1.2, color: q ? CRIM : GOLD };
    if (q) { fill('#e0a012'); rays(540, 850, 18, t * .12, '#ffcf4a'); } else { drape(0, W, 1 + t * .5); radial('rgba(255,150,60,.5)', 540, 900, 900); }
    g.save(); g.beginPath(); g.rect(0, 0, W, 1300); g.clip(); jaafar(540, 575, .72 + u * .008, q ? 'rgba(90,30,0,.6)' : 'rgba(255,190,90,.6)', 50); g.restore(); band(1270, 222, q ? CRIM : GOLD);
    line([['Best', 23.06, c], ['movie', 23.3, c]], 540, 330, 150, t, .28); line([['debut', 23.67, d], ['ever?', 24.05, d]], 540, 510, 180, t, .24);
    text(q ? '$1.03 BILLION' : 'HIS 1ST MOVIE', 540, 1434, 146, { font: 'bold', align: 'center', color: q ? CREAM : DEEP }); note('Photo (2020): BBC News Urdu, CC BY 3.0', 1800, q ? { color: DEEP, alpha: .8 } : {});
  }],
];
const enter = { 2.75: ['blocks', .3], 6.25: ['threshold', .4], 11.25: ['stairs', .5], 16.5: ['blocks', .3], 18.75: ['threshold', .4], 23: ['stairs', .5] };
const hits = [1.17, 4.4, 8.4, 9.72, 13.12, 14.05, 24.05], bright = [0, 18.75, 23];
const OPK = 1, OPX = 235, OPY = 300;

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['theatre', 'seats', 'crowd', 'stage', 'mj84', 'mj92', 'jaafar_full', 'oppenheimer'].map(k => get(k, `photos/${k}.jpg`)), get('jaafar', 'photos/jaafar.webp')]);
  tone.seats = duo(img.seats, '#070a14', '#7f97c9', 1.2, .02); tone.theatre = duo(img.theatre, '#12030a', '#ff9a4a', 1.2, .02); tone.crowd = duo(img.crowd, '#10031a', '#ff7a5c', 1.25, .02); tone.stage = duo(img.stage, '#07060a', '#ffd98a', 1.2, 0);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
