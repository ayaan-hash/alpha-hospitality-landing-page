// "£1M for the first Potter film": 29.5 s vertical Short. Candlelight palette: midnight blue, gold, oxblood, parchment.
// Cuts sit on a 120 BPM grid, words on the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 29.5, FPS = 24, NIGHT = '#0b1030', GOLD = '#ffc24a', AMBER = '#e0851c', OX = '#7d1524', PARCH = '#efe3c6', BROWN = '#2a1a0c', FILM = '#a3231f', SHOW = '#1c3f8f';
const A = layer(), B = layer(), img = {}, tone = {};
const gb = { box: GOLD, color: BROWN }, nb = { box: NIGHT }, OFF = -2000;

// This video's own transitions: a candlelight circle and a turning page.
blocks = (src, p) => { // page: the new picture slides over with a lit edge
  const x = W * (1 - out(p)); g.save(); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 90; g.fillStyle = PARCH; g.fillRect(x - 16, 0, W + 40, H); g.restore(); g.drawImage(src, x, 0);
};
threshold = (src, p) => { // light: a circle opens from the middle with a gold rim
  const r = 1150 * inout(clamp(p)) + 20; g.save(); g.beginPath(); g.arc(540, 900, r, 0, 7); g.clip(); g.drawImage(src, 0, 0); g.restore();
  g.save(); g.strokeStyle = GOLD; g.lineWidth = 16; g.shadowColor = AMBER; g.shadowBlur = 70; g.beginPath(); g.arc(540, 900, r, 0, 7); g.stroke(); g.restore();
};
function pic(m, scale, fx, fy, sx = 540, sy = 960) { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); }
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, c = '6,8,24') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function glow(c, base = NIGHT, y = 900, r1 = 1150) { fill(base); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, base); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 42 : 25, { font: 'mono', align: 'center', alpha: .8, ...o }); }
function stand(m, x, y, h, o = {}) { const w = h * m.width / m.height; g.save(); if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = o.blur || 60; } g.imageSmoothingQuality = 'high'; g.drawImage(m, x - w / 2, y - h, w, h); g.restore(); }
function big(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = o.still ? 1 : 1.2 - .2 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 55; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function sparks(t, n = 46, c = GOLD) { // slow embers rising
  g.fillStyle = c; for (let i = 0; i < n; i++) { const s = 2 + hash(i) * 5, y = H - ((hash(i + 50) * H + t * (50 + hash(i + 9) * 110)) % H), x = hash(i + 99) * W + 26 * Math.sin(t * 1.3 + i); g.globalAlpha = .25 + .5 * hash(Math.floor(t * 9) + i * 3); g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } g.globalAlpha = 1;
}
function card(m, x, y, w, h, z, fx, fy) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); pic(m, z, fx, fy, x + w / 2, y + h / 2); g.restore(); }
function label(s, t, t0, y = 1600) { if (t >= t0) note(s, y, { font: 'bold', alpha: out(prog(t, t0, .25)) }); }

const scenes = [
  [0, t => { // Daniel Radcliffe reportedly got one million pounds for the first Harry Potter movie.
    if (t < 3.25) {
      const pay = t >= 1.94, k = 1 + t * .008; glow(pay ? '#c9741a' : '#3554c4', NIGHT, 760, 1250); sparks(t);
      g.save(); g.shadowColor = pay ? 'rgba(60,20,0,.9)' : 'rgba(0,0,0,.6)'; g.shadowBlur = 40; const p = pay ? 1.1 - .1 * out(prog(t, 1.94, .3)) : 1; g.translate(470, 560); g.scale(p, p); text('£1M', 0, 0, 470, { font: 'bold', align: 'center', color: pay ? '#fff3d6' : GOLD }); g.restore();
      g.save(); g.translate(540, 1000); g.scale(k, k); g.translate(-540, -1000); stand(img.r22, 556, 1745, 1320, { shadow: 'rgba(0,0,0,.55)' }); g.restore();
      shade(1330, 1480, 0, .97); g.fillStyle = 'rgba(6,8,24,.97)'; g.fillRect(0, 1479, W, 441);
      if (t < .92) big('HARRY POTTER', 540, 1505, 138, t, 0, { still: 1 });
      else { line([['Daniel', .06], ['Radcliffe', .42]], t < 1.16 ? 540 : OFF, 1500, 138, t); line([['reportedly', 1.16, { font: 'serif', k: 1.3, color: GOLD }], ['got', 1.71]], t >= 1.16 && !pay ? 540 : OFF, 1500, 138, t); line([['one', 1.94, gb], ['million', 2.24, gb], ['pounds', 2.65, gb]], pay ? 540 : OFF, 1495, 108, t, .42); }
      if (t > .92) { label('Reported by UK press. US outlets say $1M.', t, 1.94, 1595); note('Daniel Radcliffe, 2022. Photo: Philip Romano, CC BY-SA 4.0'); }
      return;
    }
    const u = t - 3.25; fill('#0c0602'); pic(img.books, .98 + u * .02, 700, 1130, 540, 960); shade(0, 900, .75, .1, '20,8,0'); sparks(t, 30);
    line([['for', 3.38], ['the', 3.52], ['first', 3.6, { font: 'serif', k: 1.35, color: GOLD }]], 540, 340, 130, t); line([['Harry', 3.99], ['Potter', 4.26], ['movie', 4.59]], 540, 490, 116, t);
    stand(img.r15, 540, 1790 + 900 * (1 - out(prog(t, 3.2, .4))), 1210 + u * 14, { shadow: 'rgba(0,0,0,.8)' }); shade(1430, 1720, 0, 1, '12,6,2'); g.fillStyle = '#0c0602'; g.fillRect(0, 1719, W, 201);
    label('Reported pay: £1 million', t, 3.6); note('Radcliffe, 2015. Photo: Gage Skidmore, CC BY-SA 2.5. Books: stock');
  }],
  [5.5, t => { // By the sixth one? Reportedly, fifteen million.
    const u = t - 5.5, hit = t >= 7.38; glow(hit ? '#d0861a' : '#c0283c', hit ? '#3a1504' : '#2c0610', 820, 1250); sparks(t, 40);
    if (!hit) { line([['By', 5.56], ['the', 5.65], ['sixth', 5.74, { font: 'serif', k: 1.3, color: GOLD }], ['one?', 6.13]], 540, 350, 124, t);
      for (let i = 0; i < 6; i++) { const on = t >= 5.62 + i * .09, x = 145 + i * 158; g.fillStyle = on ? (i === 5 ? GOLD : PAPER) : 'rgba(243,243,236,.18)'; g.fillRect(x - 62, 440, 124, 124); text(String(i + 1), x, 535, 92, { font: 'bold', align: 'center', color: i === 5 ? BROWN : '#2c0610' }); } }
    else { g.save(); g.shadowColor = '#ffb13b'; g.shadowBlur = 55; big('£15M', 540, 560, 395, t, 7.38, { color: '#fff3d6' }); g.restore(); }
    stand(img.r10, 545, 1800, 1200 + u * 12, { shadow: 'rgba(0,0,0,.7)' }); shade(1280, 1560, 0, .96, '20,5,6'); g.fillStyle = 'rgba(20,5,6,.96)'; g.fillRect(0, 1559, W, 361);
    if (!hit) line([['Reportedly,', 6.73, { font: 'serif', k: 1.2, color: GOLD }]], 540, 1460, 130, t); else { line([['fifteen', 7.38, gb], ['million', 7.77, gb]], 540, 1410, 122, t, .42);
      const p = prog(t, 7.4, .6); for (let i = 0; i < 15; i++) if (p > i / 15) { g.fillStyle = i ? GOLD : PAPER; g.fillRect(96 + i * 60, 1478, 48, 48); } label('1 square = £1M reported. US outlets say $24M.', t, 7.5, 1590); }
    note('Radcliffe, 2010. Photo: Joella Marano, CC BY-SA 2.0');
  }],
  [8.75, t => { // And now, there's a new Harry Potter. A TV series, on HBO.
    const u = t - 8.75;
    if (t < 10.7) { fill('#070b1c'); const z = 2.06 + u * .05; pic(img.castle, z, 690, 420, 540, 420 * z); shade(0, 700, .8, 0); shade(1300, 1920, 0, .85); sparks(t, 30);
      line([['And', 8.81], ['now,', 8.91], ["there's", 9.24]], 540, 340, 118, t); line([['a', 9.45], ['new', 9.48, { font: 'serif', k: 1.6, color: GOLD }]], 540, 530, 150, t); line([['Harry', 9.67, gb], ['Potter', 9.92, gb]], 540, 1420, 140, t, .42); note('Eilean Donan Castle, Scotland. Stock photo, not from the series'); return; }
    fill('#120a08'); pic(img.friends, 1.2 + (t - 10.7) * .02, 760, 480, 540, 1190); shade(660, 1000, 1, 0, '14,8,10'); g.fillStyle = 'rgb(14,8,10)'; g.fillRect(0, 0, W, 661); shade(1200, 1650, 0, .95, '14,8,10'); g.fillStyle = 'rgba(14,8,10,.95)'; g.fillRect(0, 1649, W, 271);
    g.save(); g.shadowColor = '#6f9bff'; g.shadowBlur = 90; g.fillStyle = '#020204'; g.fillRect(108, 420, 864, 500); g.restore(); card(img.viaduct, 126, 438, 828, 464, .68 + (t - 10.7) * .015, 760, 480);
    line([['A', 10.71], ['TV', 10.78], ['series,', 11.22, { font: 'serif', k: 1.3, color: GOLD }]], 540, 345, 134, t); line([['on', 11.7, gb], ['HBO', 11.83, { ...gb, font: 'bold' }]], 540, 1430, 150, t, .42);
    label('Out now. In India: JioHotstar', t, 11.4, 1540); note('Glenfinnan Viaduct, Scotland. Stock photos, not from the series');
  }],
  [13, t => { // The first season reportedly cost about two hundred million dollars.
    const u = t - 13, hit = t >= 15.48; fill('#05070f'); pic(hit ? tone.ruinGold : tone.ruinBlue, 1.72 + u * .03, 690, 520, 540, 520 * (1.72 + u * .03)); shade(0, 900, .9, 0); shade(1200, 1920, 0, .9); sparks(t, hit ? 60 : 24);
    line([['The', 13.06], ['first', 13.12], ['season', 13.47, { font: 'serif', k: 1.25, color: GOLD }]], 540, 340, 122, t); line([['reportedly', 14.07], ['cost', 14.59], ['about', 15.03]], 540, 475, 100, t);
    if (hit) { const v = Math.round(200 * out(prog(t, 15.48, .5))); g.save(); g.shadowColor = 'rgba(40,14,0,.95)'; g.shadowBlur = 60; big('$' + v + 'M', 540, 790, 296, t, 15.48, { color: '#fff3d6' }); g.restore(); }
    line([['two', 15.48, gb], ['hundred', 15.69, gb]], 540, 1300, 112, t, .42); line([['million', 16.01, gb], ['dollars', 16.39, gb]], 540, 1440, 112, t, .42);
    label("Reported by Variety. HBO hasn't confirmed it.", t, 14.1, 1550); note('Kilchurn Castle, Scotland. Stock photo, not from the series');
  }],
  [17.25, t => { // That's eight episodes. Around twenty-five million each.
    const u = t - 17.25, hit = t >= 18.95; glow('#27408f', '#080c22', 900, 1300);
    line([["That's", 17.31], ['eight', 17.54, { font: 'serif', k: 1.4, color: GOLD }], ['episodes', 17.75]], 540, 340, 98, t);
    const P = [[img.castle, .5, 690, 400], [img.candle, .5, 660, 480], [img.viaduct, .5, 800, 480], [img.book, .42, 700, 1330], [img.ruin, .5, 690, 560], [img.train, .42, 760, 950], [img.books, .42, 500, 1400], [img.kilchurn, .5, 700, 440]];
    P.forEach(([m, z, fx, fy], i) => { const t0 = 17.3 + i * .1, p = out(prog(t, t0, .3)); if (!p) return; const x = 90 + (i % 2) * 460, y = 420 + (i >> 1) * 218 + 90 * (1 - p); g.globalAlpha = p; card(m, x, y, 440, 200, z * (1.04 + u * .012), fx, fy);
      const on = t >= 18.95 + i * .1; g.fillStyle = on ? 'rgba(20,8,0,.5)' : 'rgba(6,8,24,.25)'; g.fillRect(x, y, 440, 200); g.globalAlpha = 1; if (on) big('$25M', x + 220, y + 138, 124, t, 18.95 + i * .1, { color: '#fff3d6', glow: 'rgba(0,0,0,.8)' }); else text(String(i + 1), x + 26, y + 98, 92, { font: 'bold', alpha: p }); if (on) { g.strokeStyle = GOLD; g.lineWidth = 5; g.strokeRect(x, y, 440, 200); } });
    line([['Around', 18.67], ['twenty-five', 18.95, gb]], t < 19.51 ? 540 : OFF, 1430, 112, t, .42); line([['million', 19.51, gb], ['each', 19.89, gb]], t >= 19.51 ? 540 : OFF, 1430, 124, t, .42);
    label('$200M reported ÷ 8 episodes', t, 18.9, 1540); note('Stock photos, not from the series');
  }],
  [20.75, t => { // The first movie cost about a hundred and twenty-five million. For the whole thing.
    fill(PARCH); g.strokeStyle = 'rgba(90,60,20,.13)'; g.lineWidth = 2; for (let y = 60 + (t * 10) % 90; y < H; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const ink = { color: BROWN }, base = 1390, bh = 78; line([['The', 20.81, ink], ['first', 20.87, { font: 'serif', k: 1.3, color: FILM }], ['movie', 21.22, ink]], 540, 330, 124, t); line([['cost', 21.54, ink], ['about', 21.91, ink], ['a', 22.13, ink], ['hundred', 22.16, ink]], t < 24.16 ? 540 : OFF, 460, 92, t);
    const l1 = t < 24.16 ? 540 : OFF; line([['and', 22.67, ink], ['twenty-five', 22.79, ink], ['million', 23.36, ink]], l1, 570, 92, t); line([['for', 24.16, ink], ['the', 24.28, ink], ['whole', 24.35, { font: 'serif', k: 1.3, color: FILM }], ['thing', 24.61, ink]], t >= 24.16 ? 540 : OFF, 470, 112, t);
    const stack = (x, n, t0, src, z, fx, fy, col) => { for (let i = 0; i < n; i++) { const p = out(prog(t, t0 + i * .09, .25)); if (!p) continue; const y = base - (i + 1) * bh - 200 * (1 - p); g.globalAlpha = p; g.save(); g.beginPath(); g.rect(x, y, 390, bh - 8); g.clip(); pic(src, z, fx, fy, x + 195, base - n * bh / 2 - 200 * (1 - p)); g.restore(); g.globalAlpha = 1; } g.fillStyle = col; };
    stack(110, 5, 22.13, tone.trainRed, .5, 760, 900); stack(580, 8, 20.6, tone.castleBlue, .8, 690, 500);
    g.fillStyle = BROWN; g.fillRect(80, base, 920, 6); if (t > 22.16) big('$125M', 305, base - 5 * bh - 40, 138, t, 22.16, { color: FILM }); const p2 = prog(t, 21.3, .25); text('$200M', 775, base - 8 * bh - 26, 118, { font: 'bold', align: 'center', color: SHOW, alpha: p2 });
    text('First movie, 2001', 305, base + 58, 42, { font: 'bold', align: 'center', color: BROWN }); text('Season 1 (reported)', 775, base + 58, 42, { font: 'bold', align: 'center', color: BROWN });
    text('1 block = $25M, about one episode', 540, base + 116, 34, { font: 'mono', align: 'center', color: BROWN }); note('Not adjusted for inflation', 1580, { font: 'bold', color: FILM, alpha: 1 }); note('Stock photos, not from the film or series', 1840, { color: BROWN });
  }],
  [25.5, t => { // So, are you watching the new one? Or sticking with the old?
    const u = t - 25.5, old = t >= 27.21, y = 900; fill(NIGHT);
    g.save(); g.beginPath(); g.rect(0, 0, W, y); g.clip(); pic(old ? tone.castleBlue : img.castle, 1.5 + u * .03, 690, 410, 540, 610); shade(0, 460, .85, .1); g.restore();
    g.save(); g.beginPath(); g.rect(0, y, W, H - y); g.clip(); g.translate(0, 0); g.fillStyle = old ? '#b3541a' : OX; g.fillRect(0, y, W, H - y); const r = g.createRadialGradient(540, 1300, 40, 540, 1300, 800); r.addColorStop(0, old ? GOLD : '#c0384a'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, y, W, H - y); g.restore();
    stand(img.r14, 540, 1530, 680 + u * 4, { shadow: 'rgba(40,5,0,.7)' }); g.fillStyle = PARCH; if (!old) { g.fillRect(0, y - 5, 200, 10); g.fillRect(880, y - 5, 200, 10); }
    shade(1340, 1490, 0, .98, '26,8,4'); g.fillStyle = 'rgba(26,8,4,.98)'; g.fillRect(0, 1489, W, 431); sparks(t, 40);
    line([['So,', 25.56], ['are', 25.8], ['you', 25.9], ['watching', 26.04]], 540, 330, 104, t); line([['the', 26.47], ['new', 26.53, { font: 'serif', k: 1.5, color: GOLD }], ['one?', 26.71]], 540, 500, 134, t);
    line([['Or', 27.21], ['sticking', 27.35]], old && t < 27.75 ? 540 : OFF, 1490, 124, t); line([['with', 27.75], ['the', 27.89], ['old?', 28.02, { ...gb, font: 'serif', k: 1.3 }]], t >= 27.75 ? 540 : OFF, 1495, 120, t, .4);
    label('Tell me in the comments', t, 28.3, 1600); note('Radcliffe, 2014. Photo: Gage Skidmore, CC BY-SA 2.0. Castle: stock');
  }],
];
const enter = { 5.5: ['threshold', .4], 8.75: ['blocks', .35], 13: ['threshold', .4], 17.25: ['blocks', .35], 20.75: ['blocks', .35], 25.5: ['threshold', .4] };
const hits = [1.94, 3.25, 7.38, 10.7, 15.48], bright = [20.75];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['castle', 'ruin', 'train', 'viaduct', 'books', 'candle', 'book', 'friends', 'kilchurn'].map(k => get(k, `photos/${k}.jpg`)), ...['r22', 'r15', 'r10', 'r14'].map(k => get(k, `photos/${k}.webp`))]);
  tone.ruinBlue = duo(img.ruin, '#04081c', '#8fb0ff', 1.2, .04); tone.ruinGold = duo(img.ruin, '#1a0702', '#ffbe55', 1.25, .06); tone.castleBlue = duo(img.castle, '#0c1c4c', '#a9c4ff', 1.5, .3); tone.trainRed = duo(img.train, '#4a0c0c', '#ffb08a', 1.1, 0);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
