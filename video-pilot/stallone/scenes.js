// "He sold his dog": 30.5 s vertical Short, styled as a 1970s fight-night handbill. Word times come from words.json.
// Shorts buttons cover the bottom and lower right, so key text stays between y = 200 and y = 1520.
const DUR = 30.5, FPS = 24, CREAM = '#f1e6cb', OX = '#b3201b', DEEP = '#6e0f10', MUST = '#f2b632', NAVY = '#14233f', INKY = '#17120f', PINE = '#1d4a3c', SKY = '#8fb7c4';
const A = layer(), B = layer(), img = {}, cut = {}, tone = {};

// ---------- handbill kit ----------
function put(m, k, ix, iy, sx, sy, rot = 0) { // image point (ix, iy) lands on screen point (sx, sy)
  g.save(); g.translate(sx, sy); g.rotate(rot); g.scale(k, k); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, -ix, -iy); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function screen(src, cell, alpha = .2) { // faint print dots over a photo; shapes and faces stay untouched
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0); const p = layer(cell * 2, cell * 2), r = p.getContext('2d'); r.fillStyle = INKY;
  for (const [x, y] of [[.5, .5], [1.5, 1.5]]) { r.beginPath(); r.arc(x * cell, y * cell, cell * .42, 0, 7); r.fill(); }
  q.globalCompositeOperation = 'source-atop'; q.globalAlpha = alpha; q.fillStyle = q.createPattern(p, 'repeat'); q.fillRect(0, 0, c.width, c.height); return c;
}
function solid(src, lo, hi) { const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0); const im = q.getImageData(0, 0, c.width, c.height), d = im.data; for (let i = 3; i < d.length; i += 4) d[i] = clamp((d[i] - lo) / (hi - lo)) * 255; q.putImageData(im, 0, 0); return c; }
const PAD = 40;
function sticker(src, edge) { // paper-cut edge round a cut-out; keeps the photo's own coordinates, shifted by PAD
  const w = src.width + PAD * 2, h = src.height + PAD * 2, s = layer(w, h), q = s.getContext('2d'); q.drawImage(src, PAD, PAD); q.globalCompositeOperation = 'source-in'; q.fillStyle = CREAM; q.fillRect(0, 0, w, h);
  const c = layer(w, h), r = c.getContext('2d'); for (let i = 0; i < 24; i++) r.drawImage(s, Math.cos(i * Math.PI / 12) * edge, Math.sin(i * Math.PI / 12) * edge); r.drawImage(src, PAD, PAD); return c;
}
function who(key, k, ix, iy, sx, sy, rot = 0) { g.save(); g.shadowColor = 'rgba(15,5,0,.5)'; g.shadowBlur = 28; g.shadowOffsetX = 12; g.shadowOffsetY = 14; put(cut[key], k, ix + PAD, iy + PAD, sx, sy, rot); g.restore(); }
function rays(a, b, cx, cy, t, n = 18) {
  fill(a); g.fillStyle = b; for (let i = 0; i < n; i++) { const u = (i / n) * Math.PI * 2 + t * .05, v = u + Math.PI / n; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(u) * 2600, cy + Math.sin(u) * 2600); g.lineTo(cx + Math.cos(v) * 2600, cy + Math.sin(v) * 2600); g.fill(); }
}
function dotfade(y0, y1, c, step = 34) { // halftone gradient: small dots at y0, solid at y1
  g.fillStyle = c; const n = Math.abs(y1 - y0) / step * 2; for (let j = 0; j <= n; j++) { const y = lerp(y0, y1, j / n), r = step * .74 * j / n; for (let x = (j % 2) * step / 2; x < W + step; x += step) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
}
// Tall letterpress capitals stretched to an exact width and cap height. x is the left edge, y the baseline.
function poster(s, x, y, w, h, color = CREAM, o = {}) {
  const m = measure(s, 200, 'bold') + 8; g.save(); g.translate(x + w / 2, y - h / 2); g.rotate(o.rot || 0); g.scale(o.k || 1, o.k || 1); g.translate(-w / 2, h / 2); g.scale(w / m, h / 145.5);
  if (o.drop) text(s, o.drop * m / w, o.drop * 145.5 / h, 200, { font: 'bold', color: o.dropColor || INKY }); text(s, 0, 0, 200, { font: 'bold', color }); g.restore();
}
const punch = (t, t0, a = .35, d = .22) => 1 + a * (1 - out(prog(t, t0, d))); // lands big, settles to 1
function band(s, x, y, size, box = INKY, color = CREAM, rot = 0, font = 'bold') { // label on a paper strip, centred on x
  const w = measure(s, size, font) + size * .7; g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = box; g.fillRect(-w / 2, -size * .72, w, size * 1.4); text(s, 0, size * .33, size, { font, color, align: 'center' }); g.restore();
}
function stamp(s, x, y, w, h, t, t0, c = OX, rot = -.1, bg) { // rubber stamp
  if (t < t0) return; const k = punch(t, t0, .8, .16); g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.globalAlpha *= clamp((t - t0) * 14); if (bg) { g.fillStyle = bg; g.fillRect(-w / 2, -h / 2, w, h); }
  g.strokeStyle = c; g.lineWidth = 14; g.strokeRect(-w / 2, -h / 2, w, h); g.lineWidth = 4; g.strokeRect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32); poster(s, -w / 2 + 44, h / 2 - 48, w - 88, h - 96, c); g.restore();
}
function price(s, x, y, k, rot) { // cardboard price tag, drawn round its centre
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k);
  g.shadowColor = 'rgba(15,5,0,.55)'; g.shadowBlur = 24; g.shadowOffsetX = 10; g.shadowOffsetY = 14; g.fillStyle = MUST; g.beginPath(); g.moveTo(-310, -70); g.lineTo(-215, -165); g.lineTo(310, -165); g.lineTo(310, 165); g.lineTo(-215, 165); g.lineTo(-310, 70); g.fill(); g.shadowColor = 'transparent';
  g.strokeStyle = INKY; g.lineWidth = 5; g.strokeRect(-190, -143, 478, 286); g.fillStyle = INKY; g.beginPath(); g.arc(-258, 0, 21, 0, 7); g.fill();
  poster(s, -160, 104, 420, 208, INKY); g.restore();
}
function foot(y0, y1, c) { dotfade(y0, y1, c, 30); g.fillStyle = c; g.fillRect(0, y1 - 4, W, H); } // melts a photo's lower edge into the floor
function rules(y, c) { g.fillStyle = c; g.fillRect(60, y, 960, 12); g.fillRect(60, y + 20, 960, 4); }
function small(s, y = 1866, size = 25) { const w = measure(s, size, 'mono') + 36; g.fillStyle = 'rgba(23,18,15,.82)'; g.fillRect(540 - w / 2, y - size * 1.05, w, size * 1.55); text(s, 540, y, size, { font: 'mono', align: 'center', color: CREAM }); }
const NOT = 'Same breed, not the actual dog';
function wide(m, k, ix, iy, t, u0, z = .03) { put(m, k * (1 + (t - u0) * z), ix, iy, 540, 900); }

const scenes = [
  [0, t => { // Sylvester Stallone was so broke. This frame is the thumbnail, so nothing animates in.
    rays(OX, '#9c1814', 430, 860, t); dotfade(1250, 1960, DEEP);
    poster('SOLD HIS', 60, 420, 800, 215, CREAM, { drop: 9 }); poster('DOG', 690, 690, 340, 225, CREAM, { drop: 9 });
    const z = 1 + t * .014; who('s77', 1.6 * z, 450, 590, 325, 1345); price('$40', 725, 1235, 1.03, -.09 + Math.sin(t * 2.4) * .012);
    small('Stallone, 1977. Photo: NBC, public domain');
  }],
  [2.25, t => { // he says he sold his dog for forty dollars
    const u = t - 2.25; rays(MUST, '#e8a51f', 560, 900, t); dotfade(1300, 1960, '#b9691a');
    poster('“SOLD.”', 70, 470, 940, 250, OX, { drop: 8, k: punch(t, 2.65, .1) }); band('Stallone’s own account', 540, 545, 46, INKY, CREAM);
    who('dogface', .7 + u * .012, 623, 640, 530, 1020, Math.sin(u * 1.6) * .012); foot(1330, 1530, '#b9691a');
    if (t > 3.5) { const p = out(prog(t, 3.5, .3)); price('$40', 800, 1215 - 500 * (1 - p), .72, .1 + .5 * (1 - p) * Math.cos(u * 9) + Math.sin(u * 3) * .03); }
    band(NOT, 540, 1575, 36, CREAM, INKY); small('Photo: Lilly M, CC BY-SA 2.5');
  }],
  [5, t => { // His way out? A script he wrote. Rocky.
    const u = t - 5; if (t < 6.55) { fill(NAVY); put(tone.type, 1.55 + u * .05, 830, 470, 540, 1130); const r = g.createLinearGradient(0, 380, 0, 760); r.addColorStop(0, NAVY); r.addColorStop(1, 'rgba(20,35,63,0)'); g.fillStyle = r; g.fillRect(0, 380, W, 380); g.fillStyle = NAVY; g.fillRect(0, 0, W, 381);
      const p = out(prog(t, 5.05, 1.1)), y = 950 - 500 * p; g.save(); g.beginPath(); g.rect(0, 0, W, 905); g.clip(); g.translate(540, y); g.rotate(-.012); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40; g.fillStyle = CREAM; g.fillRect(-300, -230, 600, 900); g.shadowColor = 'transparent';
      const L = [['UNTITLED', 0], ['a screenplay', 78], ['by', 200], ['Sylvester Stallone', 270]]; L.forEach(([s, dy], i) => { const n = Math.floor(clamp((t - 5.1 - i * .22) * 34, 0, s.length)); const f = i ? 42 : 72; text(s.slice(0, n), -measure(s, f, 'mono') / 2, -90 + dy, f, { font: 'mono', color: INKY }); }); g.restore(); small('Stock photo of a typewriter'); return; }
    rays(NAVY, '#1b2f54', 540, 1000, t); dotfade(1350, 1960, '#0a1324'); const k = 1 + (t - 6.55) * .03; who('gloves', .57 * k, 640, 800, 540, 1010, -.05); poster('ROCKY', 60, 560, 960, 330, MUST, { drop: 10, k: punch(t, 6.55, .25) }); small('Old boxing gloves. Photo: Renhour48, CC0');
  }],
  [7.5, t => { // Hollywood wanted the script. But not him.
    const no = t >= 9.02; if (!no) { fill(INKY); wide(tone.party, 1.5, 1080, 560, t, 7.5, .04); dotfade(1150, 1800, OX); g.fillStyle = OX; g.fillRect(0, 1790, W, 130); poster('WANTED:', 60, 420, 800, 190, CREAM, { drop: 9 }); if (t > 8.35) poster('THE SCRIPT', 60, 640, 960, 180, MUST, { drop: 9, k: punch(t, 8.35, .2) }); small('Stallone, 1978. Photo: Alan Light, CC BY 2.0'); return; }
    fill(INKY); const z = 1 + (t - 9.02) * .05; put(tone.party2, 2.2 * z, 1205, 600, 540, 990); g.fillStyle = OX; g.fillRect(0, 0, W, 215); stamp('NOT HIM', 540, 400, 900, 300, t, 9.2, OX, -.04, CREAM); band('1978', 180, 1340, 60, CREAM, INKY); small('Photo: Alan Light, CC BY 2.0');
  }],
  [10.25, t => { // He says the offers went as high as $360,000.
    const u = t - 10.25, p = t < 12.08 ? .42 * prog(t, 10.7, 1.3) : .42 + .58 * inout(prog(t, 12.08, 1.5)), v = Math.round(20 + 340 * p) * 1000, pay = '$' + v.toLocaleString('en-US'), pw = 880 * Math.min(1, measure(pay, 100, 'bold') / measure('$360,000', 100, 'bold')); fill(PINE); wide(tone.cash, 1.15, 700, 1100, t, 10.25, .03); dotfade(1200, 1900, '#0c2a20');
    g.fillStyle = CREAM; g.save(); g.translate(540, 410); g.rotate(-.025); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.fillRect(-500, -190, 1000, 380); g.shadowColor = 'transparent'; g.strokeStyle = INKY; g.lineWidth = 6; g.strokeRect(-478, -168, 956, 336);
    text(t < 13.58 ? 'THE OFFERS, HE SAYS' : 'TOP OFFER, HE SAYS', 0, -106, 50, { font: 'bold', color: INKY, align: 'center' }); poster(pay, -pw / 2, 64, pw, 144, OX, { k: punch(t, 13.6, .08) }); text('Other reports: $150,000 to $300,000', 0, 148, 36, { font: 'bold', color: INKY, align: 'center' }); g.restore();
    who('s12', .84 + u * .008, 695, 900, 520, 1330); foot(1430, 1640, '#0c2a20'); band('2012', 910, 800, 50, MUST, INKY, .05); small('Photo: Gage Skidmore, CC BY-SA 3.0');
  }],
  [14.5, t => { // He still said no.
    const u = t - 14.5, hit = t >= 15.2; rays(hit ? OX : MUST, hit ? '#9c1814' : '#e8a51f', 540, 900, t); dotfade(1300, 1960, hit ? DEEP : '#b9691a');
    if (hit) poster('NO.', 50, 690, 980, 470, CREAM, { drop: 14, k: punch(t, 15.2, .3) }); else poster('STILL', 60, 470, 960, 260, OX, { drop: 8 });
    who('s84', .98 + u * .02, 366, 660, 540, 1230); band('1984', 910, 1000, 50, CREAM, INKY, .05); small('Photo: Alan Light, CC BY 2.0');
  }],
  [16, t => { // He'd only sell it if he played Rocky.
    const u = t - 16; fill(NAVY); wide(tone.ring, .98, 700, 1050, t, 16, .02);
    g.save(); g.translate(540, 455); g.rotate(.018); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.fillStyle = CREAM; g.fillRect(-490, -235, 980, 470); g.shadowColor = 'transparent'; g.strokeStyle = OX; g.lineWidth = 12; g.strokeRect(-465, -210, 930, 420);
    poster('THE DEAL', -430, -70, 540, 105, OX); text('Role of Rocky, played by:', -430, 25, 52, { font: 'bold', color: INKY }); g.fillStyle = INKY; g.fillRect(-430, 165, 860, 6); if (t > 16.95) { const s = 'Sylvester Stallone', n = Math.ceil(s.length * prog(t, 16.95, .5)); text(s.slice(0, n), -420, 143, 128, { font: 'serif', color: OX }); } g.restore();
    who('s88', .8 + u * .01, 624, 920, 540, 1385); band('1988', 170, 850, 50, MUST, INKY, -.05); small('Photo: Towpilot, CC BY-SA 3.0. The deal card is an illustration');
  }],
  [18.25, t => { // They finally agreed, reportedly for a lot less money.
    if (t < 19.75) { const u = t - 18.25; rays(PINE, '#235a49', 540, 900, t); dotfade(1300, 1960, '#0c2a20'); who('s10', .83 + u * .015, 656, 1090, 540, 1385); foot(1540, 1790, '#0c2a20'); stamp('DEAL', 540, 370, 800, 310, t, 18.3, OX, -.05, CREAM); band('2010', 150, 800, 50, MUST, INKY, -.05); small('Photo: Gage Skidmore, CC BY-SA 3.0'); return; }
    fill(CREAM); g.fillStyle = '#e2d3ae'; for (let y = 200; y < 1400; y += 120) g.fillRect(60, y, 960, 4); const base = 1290, a = 1, b = inout(prog(t, 20.4, .6)); rules(base, INKY); poster('PRICE OF THE SCRIPT', 110, 345, 860, 105, INKY);
    g.fillStyle = PINE; g.fillRect(110, base - 850 * a, 380, 850); poster('$360K', 140, base - 690, 320, 110, CREAM); text('top offer,', 300, base - 610, 50, { font: 'bold', align: 'center' }); text('he says', 300, base - 550, 50, { font: 'bold', align: 'center' });
    const h = lerp(850, 65, b); g.fillStyle = OX; g.fillRect(590, base - h, 380, h); if (b > .85) { const k = punch(t, 20.9, .15); poster('$20K-$35K', 565, base - 235, 430, 105, OX, { k }); text('what he got,', 780, base - 170, 50, { font: 'bold', align: 'center', color: INKY }); text('reports vary', 780, base - 110, 50, { font: 'bold', align: 'center', color: INKY }); const y = base - 420 - Math.abs(Math.sin(t * 5)) * 24; g.strokeStyle = OX; g.lineWidth = 26; g.beginPath(); g.moveTo(780, y - 300); g.lineTo(780, y); g.stroke(); g.fillStyle = OX; g.beginPath(); g.moveTo(700, y - 10); g.lineTo(860, y - 10); g.lineTo(780, y + 80); g.fill(); }
    small('For the script. Press reports, not an official figure');
  }],
  [21.75, t => { // It won Best Picture.
    const u = t - 21.75; fill('#1a1206'); put(tone.oscar, 2.32 * (1 + u * .03), 252, 0, 540, 0); dotfade(820, 1380, '#8c5a0c'); g.fillStyle = '#8c5a0c'; g.fillRect(0, 1370, W, 550);
    if (t > 21.85) { poster('BEST', 60, 1060, 960, 170, CREAM, { drop: 10, k: punch(t, 22.12, .2) }); poster('PICTURE', 60, 1270, 960, 170, CREAM, { drop: 10, k: punch(t, 22.4, .2) }); } band('Stallone at the Oscars, March 1977', 540, 1335, 42, INKY, MUST); small('Photo: Errol Waltzer, public domain');
  }],
  [23.25, t => { // And the dog? Stallone says he bought him back. Some people dispute that story.
    const u = t - 23.25, dis = t >= 25.98; rays(dis ? '#c9bd9f' : SKY, dis ? '#bdb090' : '#7fa9b7', 540, 950, t); dotfade(1300, 1960, dis ? '#8f8263' : '#3f6b7a');
    who('dogsit', .86 + u * .01, 635, 700, 550, 1075);
    if (t < 24.16) { poster('THE DOG?', 60, 470, 960, 250, INKY, { k: punch(t, 23.4, .15) }); }
    else if (!dis) { poster('BOUGHT', 60, 375, 960, 165, OX, { k: punch(t, 24.95, .12) }); poster('BACK?', 60, 575, 960, 165, OX, { k: punch(t, 25.3, .12) }); band('Stallone’s own account', 540, 632, 46, INKY, CREAM); }
    else { g.globalAlpha = .28; poster('BOUGHT', 60, 375, 960, 165, OX); poster('BACK', 60, 575, 960, 165, OX); g.globalAlpha = 1; stamp('DISPUTED', 540, 420, 960, 330, t, 26.55, OX, -.07, CREAM); }
    band(NOT, 540, 1575, 36, CREAM, INKY); small('Photo: BootsSiR, CC BY-SA 3.0');
  }],
  [28, t => { // But that dog really is in the movie.
    const u = t - 28; rays(OX, '#9c1814', 540, 860, t); dotfade(1300, 1960, DEEP);
    const w = 860, h = 980; g.save(); g.translate(540, 760); g.rotate(-.02 + u * .004); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 50; g.fillStyle = CREAM; g.fillRect(-w / 2, -h / 2, w, h); g.shadowColor = 'transparent';
    g.save(); g.beginPath(); g.rect(-w / 2 + 34, -h / 2 + 34, w - 68, 640); g.clip(); put(tone.dog, .72 + u * .015, 640, 640, 0, -140); g.restore();
    text('In the 1976 cast list:', 0, 245, 46, { font: 'bold', color: INKY, align: 'center' }); poster('BUTKUS', -390, 415, 780, 140, OX, { k: punch(t, 28.3, .15) }); text('Stallone’s own bullmastiff', 0, 468, 44, { font: 'bold', color: INKY, align: 'center' }); g.restore();
    band(NOT, 540, 1575, 36, CREAM, INKY); small('Photo: Lilly M, CC BY-SA 2.5');
  }],
];
// Caption strips: [from, to, y, [[word, time, hot?]...]]. Lines the big type already spells out are left to it.
const CAPS = [
  [.8, 2.25, 1490, [['Stallone', .57], ['was', 1.14], ['so', 1.25], ['broke', 1.45, 1]]],
  [2.25, 3.47, 1470, [['he', 2.25], ['says', 2.33, 1], ['he', 2.55], ['sold', 2.65], ['his', 2.98], ['dog', 3.13]]], [3.47, 5, 1470, [['for', 3.5], ['forty', 3.62, 1], ['dollars', 3.95, 1]]],
  [5, 5.75, 1470, [['His', 5], ['way', 5.19], ['out?', 5.42]]], [5.75, 6.55, 1470, [['A', 5.77], ['script', 5.82, 1], ['he', 6.17], ['wrote', 6.25]]], [6.55, 7.5, 1470, [['Rocky', 6.55, 1]]],
  [7.5, 9.02, 1470, [['Hollywood', 7.5, 1], ['wanted', 8.06], ['the', 8.35], ['script', 8.41]]], [9.02, 10.25, 1500, [['But', 9.02], ['not', 9.22, 1], ['him', 9.52, 1]]],
  [10.25, 11.86, 1480, [['He', 10.25], ['says', 10.37, 1], ['the', 10.59], ['offers', 10.73], ['went', 11.15]]], [11.86, 14.5, 1480, [['as', 11.86], ['high', 11.86], ['as', 11.88], ['$360,000', 12.08, 1]]],
  [14.5, 16, 1470, [['He', 14.5], ['still', 14.65], ['said', 14.91], ['no', 15.21, 1]]],
  [16, 16.84, 1480, [['He’d', 16], ['only', 16.15, 1], ['sell', 16.42], ['it', 16.76]]], [16.84, 18.25, 1480, [['if', 16.85], ['he', 16.96, 1], ['played', 17.04], ['Rocky', 17.37]]],
  [18.25, 19.75, 1480, [['They', 18.25], ['finally', 18.4], ['agreed', 18.98, 1]]], [19.75, 21.75, 1455, [['reportedly', 19.78], ['for', 20.36], ['a', 20.58], ['lot', 20.61, 1], ['less', 20.92, 1], ['money', 21.17]]],
  [21.75, 23.25, 1480, [['It', 21.75], ['won', 21.89], ['Best', 22.15, 1], ['Picture', 22.42, 1]]],
  [23.25, 24.12, 1470, [['And', 23.25], ['the', 23.4], ['dog?', 23.46, 1]]], [24.12, 25.98, 1470, [['Stallone', 24.14], ['says', 24.63, 1], ['he', 24.9], ['bought', 24.99], ['him', 25.2], ['back', 25.33]]],
  [25.98, 28, 1470, [['Some', 26], ['people', 26.28], ['dispute', 26.64, 1], ['that', 27.05], ['story', 27.25]]],
  [28, 31, 1430, [['But', 28], ['that', 28.15], ['dog', 28.32], ['really', 28.76, 1], ['is', 29.1], ['in', 29.25], ['the', 29.33], ['movie', 29.4, 1]]],
];
function captions(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1]); if (!c) return; const [t0, , y, ws] = c; let size = 92; const gap = .27, wid = () => ws.reduce((a, [s]) => a + measure(s, size, 'bold'), 0) + gap * size * (ws.length - 1); size = Math.min(size, size * 900 / wid());
  const w = wid(), p = t0 === .8 ? out(prog(t, .8, .16)) : 1; g.save(); g.translate(540, y); g.rotate(-.012); g.fillStyle = INKY; g.fillRect((-w / 2 - 38 + 9) * p, -size * .8 + 9, (w + 76) * p, size * 1.55); const dark = t0 === 19.75; g.fillStyle = dark ? INKY : CREAM; g.fillRect((-w / 2 - 38) * p, -size * .8, (w + 76) * p, size * 1.55); let x = -w / 2;
  if (p === 1) ws.forEach(([s, tw, hot]) => { const m = measure(s, size, 'bold'); if (t >= tw - .02) { const k = 1 + .2 * (1 - out(prog(t, tw, .13))); g.save(); g.translate(x + m / 2, size * .33); g.scale(k, k); text(s, 0, 0, size, { font: 'bold', align: 'center', color: hot ? (dark ? MUST : OX) : dark ? CREAM : INKY }); g.restore(); } x += m + gap * size; }); g.restore();
}

// ---------- transitions: slash, rip and paste-up ----------
const enter = { 2.25: ['paste', .25], 5: ['slash', .3], 7.5: ['rip', .33], 10.25: ['slash', .3], 14.5: ['paste', .22], 16: ['rip', .33], 18.25: ['slash', .3], 21.75: ['paste', .25], 23.25: ['rip', .33], 28: ['slash', .3] };
const bells = [6.55, 9.02, 15.2, 19.75, 25.98]; // hard cuts inside a scene: a short cream flash bar
function render(t) {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--; const [t0, fn] = scenes[i], [kind, d] = enter[t0] || []; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && t < t0 + d) {
    const p = inout(prog(t, t0 - .04, d + .04)); drawTo(A, () => scenes[i - 1][1](t0 - .001)); drawTo(B, () => fn(t));
    if (kind === 'slash') { const x = lerp(-700, W + 80, p); g.drawImage(A, 0, 0); g.fillStyle = MUST; quad(x - 40, 180); g.fillStyle = CREAM; quad(x - 40, 70); g.save(); g.beginPath(); g.moveTo(-10, 0); g.lineTo(x + 620, 0); g.lineTo(x, H); g.lineTo(-10, H); g.clip(); g.drawImage(B, 0, 0); g.restore(); }
    else if (kind === 'rip') { g.drawImage(B, 0, 0); for (const s of [-1, 1]) { g.save(); g.translate(s * p * 760, p * 60); g.rotate(s * p * .12); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; tear(s, 0); g.fillStyle = CREAM; g.fill(); g.shadowColor = 'transparent'; tear(s, 16); g.clip(); g.drawImage(A, 0, 0); g.restore(); } }
    else { g.drawImage(A, 0, 0); const q = 1 - p; g.save(); g.translate(540 + q * 1150, 960 - q * 200); g.rotate(q * .22); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 60; g.fillStyle = CREAM; g.fillRect(-540 - 24 * q, -960 - 24 * q, W + 48 * q, H + 48 * q); g.shadowColor = 'transparent'; g.drawImage(B, -540, -960); g.restore(); }
  } else fn(t);
  for (const b of bells) if (t >= b && t < b + .13) { const p = (t - b) / .13; g.fillStyle = CREAM; quad(lerp(-900, W + 200, p), 260); }
  captions(t); finish(t, .14);
}
function quad(x, w) { g.beginPath(); g.moveTo(x + 620, 0); g.lineTo(x + 620 + w, 0); g.lineTo(x + w, H); g.lineTo(x, H); g.fill(); }
function tear(s, inset) { const e = s < 0 ? -60 : W + 60; g.beginPath(); g.moveTo(e, -40); for (let j = 0; j <= 40; j++) g.lineTo(540 + (hash(j * 3.1) - .5) * 90 + Math.sin(j * .5) * 40 + s * inset * (1 + hash(j + 50)), -40 + j * 50); g.lineTo(e, 1960); g.closePath(); }

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['type', 's78a', 'oscar77', 'ring', 'cash', 'dog'].map(k => get(k, `photos/${k}.jpg`)), ...['s77', 's84', 's88', 's10', 's12', 'dogface', 'dogsit', 'gloves'].map(k => get(k, `photos/${k}.webp`))]);
  const warm = src => duo(src, '#140d0a', '#f8eedb', 1.05, .02);
  const calm = src => { const c = layer(src.width, src.height), q = c.getContext('2d'); q.filter = 'saturate(.72)'; q.drawImage(src, 0, 0); return c; };
  cut.s77 = sticker(screen(solid(warm(img.s77), 25, 90), 3, .16), 7); cut.s88 = sticker(screen(warm(img.s88), 5, .14), 11); for (const k of ['s84', 's10', 's12', 'dogface', 'dogsit', 'gloves']) cut[k] = sticker(screen(solid(k === 's10' ? calm(img[k]) : img[k], 170, 245), 5, .1), 12);
  tone.type = duo(img.type, '#0c1730', '#e8d9b4', 1.15, .02); tone.party = screen(img.s78a, 4, .1); tone.party2 = screen(img.s78a, 3, .1); tone.cash = duo(img.cash, '#08241b', '#6f9f78', 1.1, -.08); tone.ring = duo(img.ring, '#0a1428', '#7d9cc0', 1.2, -.02); tone.oscar = screen(duo(img.oscar77, '#1a0f04', '#ffdf94', 1, .02), 3, .16); tone.dog = screen(img.dog, 5, .1);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
