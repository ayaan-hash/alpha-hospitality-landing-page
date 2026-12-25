// "Engraved": 28.5 s vertical Short. Racing green, cream and gold, built around a watch dial.
// Cuts are swept in by a second hand or opened by a bezel. Words follow the recorded voice (words.json).
const DUR = 28.5, FPS = 24, GREEN = '#0b4a34', DEEP = '#04170f', GOLD = '#e8b64a', CREAM = '#f1ead9', RUBY = '#c4161c', TAU = Math.PI * 2, OFF = -3000;
const A = layer(), B = layer(), img = {}, tone = {};
const gb = { box: GOLD, color: INK }, ib = { box: INK, color: CREAM }, ink = { color: INK }, gold = { color: GOLD };
const big = { font: 'serif', k: 1.45 };

// Photo placed so that image point (fx, fy) sits at screen point (sx, sy).
function pic(m, scale, fx, fy, sx = 540, sy = 960, rot = 0, shadow = '') {
  g.save(); g.translate(sx, sy); g.rotate(rot); if (shadow) { g.shadowColor = shadow; g.shadowBlur = 70; g.shadowOffsetY = 24; } g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(m, -fx * scale, -fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, rgb = '4,14,10') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${rgb},${a0})`); r.addColorStop(1, `rgba(${rgb},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function glow(c, y = 800, r1 = 1200, edge = DEEP) { fill(edge); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, edge); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 32 : 24, { font: 'mono', align: 'center', alpha: .75, ...o }); }
function dial(cx, cy, r, t, c = GOLD, alpha = .8) { // minute track with a stepping second hand
  g.save(); g.globalAlpha *= alpha; g.translate(cx, cy); g.fillStyle = c;
  for (let i = 0; i < 60; i++) { g.save(); g.rotate(i / 60 * TAU); const h = i % 5 === 0; g.fillRect(h ? -7 : -2.5, -r, h ? 14 : 5, h ? 62 : 32); g.restore(); }
  g.rotate(Math.floor(t * 8) / 8 * TAU / 7.5); g.fillRect(-3, -r + 80, 6, r); g.restore();
}
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .28)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 50; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function cut(s, x, y, size, o = {}) { // letters cut into metal: light lower edge, dark face
  text(s, x + 2, y + 4, size, { align: 'center', ...o, color: '#fffdf4' }); text(s, x - 1, y - 2, size, { align: 'center', ...o, color: '#1d1a14' }); text(s, x, y, size, { align: 'center', ...o, color: '#4c4538' });
}
function metal(cx, cy, r, t) { // plain brushed-steel disc: a graphic, not a photo of a watch
  g.save(); g.translate(cx, cy); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 80; g.fillStyle = '#8d918f'; g.beginPath();
  for (let i = 0; i <= 240; i++) { const a = i / 240 * TAU, q = r + (i % 4 < 2 ? 16 : 0); g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.fill(); g.shadowBlur = 0;
  const c = g.createConicGradient(.6 + t * .12, 0, 0); for (let i = 0; i <= 8; i++) c.addColorStop(i / 8, i % 2 ? '#f4f3ee' : '#a9aba6'); g.fillStyle = c; g.beginPath(); g.arc(0, 0, r - 14, 0, TAU); g.fill();
  g.lineWidth = 1; for (let i = 1; i < 60; i++) { g.strokeStyle = `rgba(${i % 2 ? '255,255,255' : '0,0,0'},.07)`; g.beginPath(); g.arc(0, 0, i * (r - 40) / 60, 0, TAU); g.stroke(); }
  g.strokeStyle = 'rgba(40,40,36,.55)'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, r - 44, 0, TAU); g.stroke(); g.restore();
}
function opening(t) { // the cover: everything is in place at 0:00
  glow('#14805a', 720, 1150); dial(470, 720, 640, 0, GOLD, .35);
  const z = 1 + t * .012; g.save(); g.translate(400, 700); g.scale(z, z); g.translate(-400, -700); pic(img.tiff25, .97, 640, 640, 395, 795, 0, 'rgba(0,0,0,.6)'); g.restore();
  shade(1120, 1540, 0, 1); g.fillStyle = 'rgb(4,14,10)'; g.fillRect(0, 1539, W, 381);
  pic(img.watch, .5 + t * .008, 456, 760, 848, 985, .1 + t * .01, 'rgba(0,0,0,.85)');
  g.save(); g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 40; text('$10,000', 540, 1362, 282, { font: 'bold', align: 'center', color: GOLD }); g.restore();
  text('Keanu Reeves', 60, 190, 92, { font: 'bold', color: CREAM });
}

const scenes = [
  [0, t => { // Keanu Reeves gave his stunt team
    opening(t);
    if (t < .82) text('EACH', 540, 1535, 120, { font: 'bold', align: 'center', color: CREAM });
    else { line([['gave', .77], ['his', 1.04], ['stunt', 1.14, gb], ['team', 1.5, gb]], 540, 1525, 104, t, .4); note('Older Submariner, not the actual watch', 1620); note('Photos: Gabriel Hutchinson, CC BY-SA 4.0; Dr.K., CC BY-SA 3.0'); }
  }],
  [1.75, t => { // Rolex watches.
    const u = t - 1.75; fill(CREAM); dial(540, 880, 700, t, GREEN, .9);
    pic(img.watch, 1.0 + u * .06, 456, 760, 540, 900, -.1 + u * .05, 'rgba(20,30,20,.5)');
    line([['Rolex', 1.81, { box: GREEN, font: 'bold' }], ['watches', 2.21, { box: GREEN, font: 'bold' }]], 540, 1500, 138, t, .42);
    note('Older Submariner, not the actual watch', 1720, { color: INK, alpha: .85 }); note('Photo: Dr.K., CC BY-SA 3.0', 1840, { color: INK });
  }],
  [3, t => { // Each one was reportedly worth around
    const u = t - 3; fill(DEEP); pic(tone.sub, 2.35 + u * .06, 560, 440, 540, 960, -.03 * u); shade(0, 900, .97, 0); shade(1200, 1920, 0, .95);
    line([['Each', 3.06], ['one', 3.27], ['was', 3.52]], 540, 330, 120, t); line([['reportedly', 3.68, { ...big, ...gold }]], 540, 500, 120, t); line([['worth', 4.26, gb], ['around', 4.79, gb]], 540, 1440, 120, t, .42);
    note('A Submariner, not the actual watch', 1560); note('Photo: Daniel Zimmermann, CC BY 2.0');
  }],
  [5, t => { // ten thousand dollars.
    const u = t - 5; fill(GOLD); g.save(); g.translate(540, 700); g.rotate(t * .06); g.fillStyle = 'rgba(150,95,0,.2)'; for (let i = 0; i < 24; i += 2) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, i / 24 * TAU, (i + 1) / 24 * TAU); g.fill(); } g.restore();
    pic(img.watch, .8 + u * .02, 456, 760, 540, 1085 + 900 * (1 - out(prog(t, 5, .35))), .1 - u * .03, 'rgba(70,40,0,.7)');
    const v = Math.round(10000 * out(prog(t, 5.1, .7)) / 10) * 10; g.save(); g.shadowColor = GOLD; g.shadowBlur = 40; slam('$' + v.toLocaleString('en-US'), 540, 440, 285, t, 5.1, { color: INK }); g.restore();
    line([['reported', 5.35, ib], ['value', 5.77, ib]], 540, 1500, 100, t, .42); note('Press estimate of the retail price', 1720, { color: INK, alpha: .95 }); note('Photo: Dr.K., CC BY-SA 3.0', 1840, { color: INK });
  }],
  [6.75, t => { // They had just finished filming John Wick four.
    const u = t - 6.75, hit = t >= 7.9; fill(hit ? RUBY : '#dedbd2');
    if (!hit) { for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#cfccc2' : '#dedbd2'; g.fillRect(i * 120, 0, 120, H); } }
    else { slam('JOHN', 540, 470, 350, t, 7.9, { color: INK }); slam('WICK', 540, 770, 350, t, 8.28, { color: INK }); }
    pic(img.bw14, .74 + u * .012, 640, 700, hit && t >= 8.46 ? 400 : 540, 1190, 0, 'rgba(0,0,0,.45)'); shade(1330, 1760, 0, .96, '5,5,6'); g.fillStyle = 'rgba(5,5,6,.96)'; g.fillRect(0, 1759, W, 161);
    if (!hit) { line([['They', 6.81, ink], ['had', 6.88, ink], ['just', 6.98, ink]], 540, 290, 116, t); line([['finished', 7.18, { ...big, color: RUBY }]], 540, 440, 122, t, .28); }
    line([['filming', 7.47, { box: INK, color: CREAM }]], hit ? OFF : 540, 610, 116, t);
    slam('4', 850, 1400, 640, t, 8.46, { color: CREAM, glow: 'rgba(0,0,0,.8)' }); note('At a John Wick event, 2014. Photo: anna Hanks, CC BY 2.0');
  }],
  [9.25, t => { // He gave them to four stunt performers,
    const u = t - 9.25; glow('#127150', 900, 1250); [[290, 720], [790, 720], [290, 1210], [790, 1210]].forEach(([x, y], i) => {
      const p = out(prog(t, 9.4 + i * .17, .35)); dial(x, y, 238, t + i, GOLD, .3); if (p) pic(img.watch, (.32 + u * .004) * p, 456, 760, x, y, (i % 2 ? .1 : -.1) + (1 - p) * 2, 'rgba(0,0,0,.7)'); });
    line([['He', 9.31], ['gave', 9.37], ['them', 9.64], ['to', 9.81]], 540, 350, 116, t);
    line([['four', 9.91, gb], ['stunt', 10.25, gb], ['performers', 10.58, gb]], 540, 1560, 96, t, .42); note('Older Submariners, not the actual watches', 1650); note('Photo: Dr.K., CC BY-SA 3.0');
  }],
  [11.5, t => { // at a dinner in
    const u = t - 11.5; fill('#0d0305'); pic(img.dinner, 2.65 + u * .1, 850, 400); shade(0, 800, .85, 0, '13,3,5'); shade(1250, 1920, 0, .9, '13,3,5');
    line([['at', 11.55], ['a', 11.7]], 540, 380, 120, t); line([['dinner', 11.74, { font: 'serif', ...gold }]], 540, 610, 300, t); line([['in', 12.09]], 540, 760, 120, t); note('Stock photo');
  }],
  [12.25, t => { // Paris.
    const u = t - 12.25; fill('#cfd3d2'); pic(tone.paris, 2.1 + u * .08, 620, 400, 540, 860); shade(1150, 1920, 0, .95); slam('Paris', 540, 1470, 470, t, 12.25, { font: 'serif', color: GOLD, glow: 'rgba(0,0,0,.8)' }); note('Stock photo');
  }],
  [13.25, t => { // And each one was engraved,
    const u = t - 13.25; glow('#3b4440', 1000, 1100, '#070a09'); pic(img.back, .9 + u * .03, 640, 640, 540, 1150, -.03 + u * .02, 'rgba(0,0,0,.8)'); shade(0, 620, .9, 0);
    line([['And', 13.31], ['each', 13.44], ['one', 13.73], ['was', 13.91]], 540, 330, 110, t);
    if (t >= 14.07) {
      const s = 'engraved', size = 270, w = measure(s, size, 'serif'), p = prog(t, 14.07, .6), x0 = 540 - w / 2; g.save(); g.beginPath(); g.rect(0, 0, x0 + w * p + 10, H); g.clip(); text(s, 540, 545, size, { font: 'serif', align: 'center', color: GOLD }); g.restore();
      if (p < 1) for (let i = 0; i < 14; i++) { const h = hash(i + Math.floor(t * 24) * 3); square(x0 + w * p + h * 90, 500 + hash(i * 7 + t) * 130, 4 + h * 10, i % 2 ? '#fff6d8' : GOLD); }
    }
    note('Back of an older Submariner, not the actual watch', 1660); note('Photo: Dr.K., CC BY-SA 3.0');
  }],
  [15, t => { // with a personal thank you.
    glow('#127150', 900, 1200); const k = .9 + .1 * out(prog(t, 15, .35)); g.save(); g.translate(540, 950); g.scale(k, k); g.translate(-540, -950); metal(540, 950, 470, t);
    cut('THE JOHN WICK FIVE', 540, 760, 62, { font: 'bold' }); if (t >= 15.64) { cut('Thank', 540, 940, 220, { font: 'serif' }); if (t >= 16.03) cut('you', 540, 1090, 220, { font: 'serif' }); } cut('KEANU', 540, 1200, 62, { font: 'bold' }); cut('JW4  2021', 540, 1275, 50, { font: 'mono' }); g.restore();
    line([['with', 15.02], ['a', 15.15], ['personal', 15.19, gold]], 540, 350, 120, t); note('Graphic of the reported wording. Name left out', 1560);
  }],
  [16.75, t => { // It wasn't the first time, either.
    const u = t - 16.75; fill(CREAM); dial(540, 900, 690, -t * 3, GREEN, .35); slam('first', 540, 660, 430, t, 17.25, { font: 'serif', color: GREEN });
    pic(img.sp19, .74 + u * .02, 680, 700, 540, 1170, 0, 'rgba(20,30,20,.4)'); shade(1300, 1700, 0, .97); g.fillStyle = 'rgba(4,14,10,.97)'; g.fillRect(0, 1699, W, 221);
    line([['It', 16.81, ink], ["wasn't", 16.89, { color: RUBY, font: 'bold' }], ['the', 17.19, ink]], 540, 290, 116, t); line([['time,', 17.59, gb], ['either', 17.95, gb]], 540, 1500, 130, t, .42); note('Photo (2019): Governo do Estado de São Paulo, CC BY 2.0');
  }],
  [18.5, t => { // On the Matrix movies,
    const u = t - 18.5; glow('#0f5d3f', 800, 1200, '#020705'); for (let i = 0; i < 18; i++) for (let j = 0; j < 30; j++) { const h = hash(i * 31 + j * 7 + Math.floor(t * 8 + hash(i) * 9)); if (h > .55) { g.globalAlpha = (h - .5) * .9; square(60 + i * 57, 90 + j * 62, 16, '#59e0a0'); } } g.globalAlpha = 1;
    slam('Matrix', 540, 700, 340, t, 18.75, { color: CREAM });
    pic(img.tiff13, .92 + u * .02, 470, 560, 540, 1210, 0, 'rgba(0,0,0,.7)'); shade(1300, 1720, 0, .98, '2,7,5'); g.fillStyle = 'rgba(2,7,5,.98)'; g.fillRect(0, 1719, W, 201);
    line([['On', 18.56], ['the', 18.68]], 540, 370, 120, t); line([['movies', 19.19, gb]], 540, 1500, 130, t); note('Photo (2013): GabboT, CC BY-SA 2.0');
  }],
  [20, t => { // he reportedly gave his stunt team
    const u = t - 20; fill(GREEN); g.fillStyle = 'rgba(4,23,15,.35)'; for (let i = -1; i < 11; i++) g.fillRect(i * 120 + (t * 50) % 120, 0, 60, H);
    line([['he', 20.0]], 540, 320, 116, t); line([['reportedly', 20.11, { font: 'serif', ...gold }]], 540, 500, 230, t);
    pic(img.ff14, 1.4 + u * .03, 640, 250, 540, 960, 0, 'rgba(0,0,0,.6)'); shade(1200, 1520, 0, 1); g.fillStyle = 'rgb(4,14,10)'; g.fillRect(0, 1519, W, 401);
    line([['gave', 20.69, gb], ['his', 20.96, gb], ['stunt', 21.06, gb], ['team', 21.46, gb]], 540, 1480, 104, t, .4); note('Photo (2014): Daniel Benavides, CC BY 2.0');
  }],
  [21.75, t => { // Harley-Davidsons.
    const u = t - 21.75, k = out(prog(t, 21.75, .45)); fill(CREAM); g.fillStyle = RUBY; g.fillRect(0, 700, W, 620); for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(255,255,255,.22)'; const L = 200 + hash(i) * 400; g.fillRect(W - ((t * 2600 + hash(i + 5) * 2000) % (W + L)), 730 + i * 48, L, 6); }
    slam('Harley-', 540, 440, 290, t, 21.84, { color: INK }); slam('Davidsons', 540, 650, 212, t, 22.19, { color: INK });
    pic(img.hd1, .81 + u * .012, 640, 430, 540 - 1300 * (1 - k), 1030, 0, 'rgba(0,0,0,.6)');
    note('Stock photo, not one of the actual bikes', 1420, { color: INK, alpha: .9 }); note('Reports differ on which film and how many', 1480, { color: INK, alpha: .9 }); note('Photo: Nitot, CC BY-SA 4.0', 1840, { color: INK });
  }],
  [23.5, t => { // Most people send a thank you card.
    const u = t - 23.5; glow('#d8cba8', 900, 1300, '#a8966a'); line([['Most', 23.56, ink], ['people', 23.77, ink], ['send', 24.14, ink], ['a', 24.39, ink]], 540, 370, 106, t);
    const k = out(prog(t, 23.5, .45)); g.save(); g.translate(540, 940 + 1100 * (1 - k)); g.rotate(-.06 + u * .02); g.shadowColor = 'rgba(60,45,10,.5)'; g.shadowBlur = 60; g.shadowOffsetY = 30; g.fillStyle = '#fffdf6'; g.fillRect(-400, -290, 800, 580); g.shadowColor = 'transparent'; g.strokeStyle = GREEN; g.lineWidth = 4; g.strokeRect(-370, -260, 740, 520); g.lineWidth = 1.5; g.strokeRect(-356, -246, 712, 492);
    line([['Thank', 24.42, { font: 'serif', color: GREEN }], ['you', 24.72, { font: 'serif', color: GREEN }]], 0, 52, 165, t, .22); g.restore();
    line([['card', 24.84, ib]], 540, 1460, 140, t);
  }],
  [25.5, t => { // Keanu gets it engraved.
    const u = t - 25.5; fill('#050505'); pic(img.oslo3, 1.3 + u * .012, 560, 540, 540, 740); shade(0, 380, .7, 0, '5,5,5'); shade(980, 1330, 0, 1, '5,5,5'); g.fillStyle = 'rgb(5,5,5)'; g.fillRect(0, 1329, W, 591);
    line([['Keanu', 25.58, { font: 'bold' }], ['gets', 26.04], ['it', 26.3]], 540, 1230, 116, t);
    if (t >= 26.39) {
      const k = out(prog(t, 26.39, .35)), s = (u * .35) % 1; g.save(); g.translate(540, 1400); g.scale(1, k); const m = g.createLinearGradient(-480, 0, 480, 60); m.addColorStop(0, '#b98a2a'); m.addColorStop(clamp(s, .01, .9), '#fff2c4'); m.addColorStop(1, '#c79632'); g.fillStyle = m; g.fillRect(-480, -125, 960, 250); g.strokeStyle = 'rgba(70,45,0,.6)'; g.lineWidth = 4; g.strokeRect(-462, -107, 924, 214);
      g.beginPath(); g.rect(-480, -125, 960 * prog(t, 26.39, .5), 250); g.clip(); cut('engraved', 0, 58, 230, { font: 'serif' }); g.restore();
    }
    note('On stage in Oslo, 2026. Photo: Birgit Fostervold, CC BY-SA 4.0');
  }],
];
const enter = { 1.75: ['sweep', .3], 3: ['bezel', .35], 5: ['sweep', .25], 6.75: ['bezel', .35], 9.25: ['sweep', .35], 12.25: ['sweep', .25], 13.25: ['bezel', .4], 15: ['sweep', .3], 16.75: ['bezel', .35], 18.5: ['sweep', .35], 21.75: ['push', .25], 23.5: ['bezel', .35], 25.5: ['sweep', .3] };
const bright = [1.75, 5, 21.75, 23.5];

// Own player: the transitions come from the watch.
function render(t) {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--; const [t0, fn] = scenes[i], [kind, d] = enter[t0] || [];
  g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && t < t0 + d) {
    const p = prog(t, t0 - .03, d), e = 1 - (1 - p) ** 2; drawTo(A, () => scenes[i - 1][1](t)); drawTo(B, () => fn(t)); g.drawImage(A, 0, 0); g.save();
    if (kind === 'sweep') { // second hand wipes the new picture in
      const a = -Math.PI / 2 + e * TAU; g.save(); g.beginPath(); g.moveTo(540, 900); g.arc(540, 900, 1700, -Math.PI / 2, a); g.closePath(); g.clip(); g.drawImage(B, 0, 0); g.restore();
      g.translate(540, 900); g.rotate(a + Math.PI / 2); g.fillStyle = GOLD; g.fillRect(-9, -1700, 18, 1840); g.beginPath(); g.arc(0, 0, 30, 0, TAU); g.fill();
    } else if (kind === 'bezel') { // a diving bezel opens on it
      const r = 60 + e * 1250; g.save(); g.beginPath(); g.arc(540, 900, r, 0, TAU); g.clip(); g.drawImage(B, 0, 0); g.restore();
      g.translate(540, 900); g.rotate(p * 1.2); g.strokeStyle = INK; g.lineWidth = 80; g.beginPath(); g.arc(0, 0, r + 38, 0, TAU); g.stroke(); g.fillStyle = CREAM; for (let k = 0; k < 60; k++) { g.save(); g.rotate(k / 60 * TAU); g.fillRect(-4, -r - 62, 8, k % 5 ? 26 : 48); g.restore(); }
    } else g.drawImage(B, -W * (1 - e), 0);
    g.restore();
  } else fn(t);
  finish(t, bright.includes(t0) ? .1 : t < 1.75 ? .2 : .35);
}

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['sub', 'oslo3', 'paris', 'dinner'].map(k => get(k, `photos/${k}.jpg`)), ...['tiff25', 'bw14', 'sp19', 'tiff13', 'ff14', 'watch', 'back', 'hd1'].map(k => get(k, `photos/${k}.webp`))]);
  tone.sub = duo(img.sub, '#03130c', '#d9f0df', 1.3, .06); tone.paris = duo(img.paris, '#08281c', '#f3ead2', 1.15, 0);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
