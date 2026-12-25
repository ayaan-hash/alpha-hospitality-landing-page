// "He was 20": 29.5 s vertical Short about Kane Parsons and Backrooms. Words sit on the recorded voice (words.json).
// The corridor is an original drawing, ray-cast here in code. It copies no film still, video frame or existing photo.
const DUR = 29.5, FPS = 24, WALL = '#d8b13c', DARK = '#1b1305', WINE = '#6d1420', LAMP = '#fbf6cf', MOSS = '#59602c';
const A = layer(), B = layer(), img = {}, tone = {}, OFF = -3000;
const lb = { box: LAMP, color: DARK }, db = { box: DARK, color: LAMP }, wn = { box: WINE, color: LAMP }, ink = { color: DARK };

// ---------- the corridor ----------
const RW = 540, RH = 960, RS = 620, rc = layer(RW, RH), rim = rc.getContext('2d').createImageData(RW, RH);
const mod = (a, n) => ((a % n) + n) % n;
const solid = (x, z, end) => z >= end || (x < -1 || x > 0) && !(mod(z, 7) === 3 || mod(z, 7) === 4 || hash(x * 13.7 + z * 5.1) > .74);
// Camera at (px, pz) looking down +z. end: far wall. dark: lamps beyond this z are off. lit: overall light level.
function hall({ pz = 0, px = 0, yaw = 0, end = 60, dark = 1e9, lit = 1 } = {}) {
  const D = rim.data, cs = Math.cos(yaw), sn = Math.sin(yaw), mid = RH / 2;
  const put = (i, r, gg, b, l) => { D[i] = r * l; D[i + 1] = gg * l; D[i + 2] = b * l; D[i + 3] = 255; };
  const light = (z, d) => { const on = z < dark ? 1 : .1, w = .5 + .5 * Math.cos((mod(z, 2) - .85) * Math.PI); return lit * on * (.84 + .34 * w) * (.2 + .8 / (1 + d * d * .008)); };
  for (let c = 0; c < RW; c++) {
    const s = (c - RW / 2) / RS, dx = sn + s * cs, dz = cs - s * sn; let mx = Math.floor(px), mz = Math.floor(pz), side = 0;
    const ax = Math.abs(1 / dx), az = Math.abs(1 / dz), sx = dx < 0 ? -1 : 1, sz = dz < 0 ? -1 : 1; let tx = (dx < 0 ? px - mx : mx + 1 - px) * ax, tz = (dz < 0 ? pz - mz : mz + 1 - pz) * az, d = 0;
    for (let n = 0; n < 90; n++) { if (tx < tz) { d = tx; tx += ax; mx += sx; side = 0; } else { d = tz; tz += az; mz += sz; side = 1; } if (solid(mx, mz, end)) break; }
    const h = RS / d, top = mid - h / 2, bot = mid + h / 2, wx = px + dx * d, wz = pz + dz * d, u = side ? wx : wz, stripe = mod(u * 9, 1) < .5 ? 1 : .955, L = light(wz - .01, d) * (side ? .93 : 1);
    for (let y = 0; y < RH; y++) {
      const i = (y * RW + c) * 4;
      if (y >= top && y < bot) {
        const v = (y - top) / h, n = hash(Math.floor(u * 90) * 3.1 + Math.floor(v * 90) * 7.7); let l = L * stripe * (.96 + .06 * n) * (1 - .22 * v);
        const stain = .5 + .5 * Math.sin(u * 2.3 + Math.sin(v * 5 + u) * 1.4); if (v > .55) l *= 1 - .16 * stain * (v - .55) / .45;
        if (v > .93) put(i, 150, 112, 44, l * (v < .94 ? .6 : 1)); else if (v < .02) put(i, 120, 96, 40, l); else put(i, 242, 190, 58, l);
      } else {
        const rd = .5 * RS / Math.abs(y + .5 - mid), fx = px + dx * rd, fz = pz + dz * rd, l = light(fz, rd);
        if (y < mid) {
          const lz = mod(fz, 2), lx = mod(fx + .5 + .5, 2) - .5, panel = Math.abs(lx - .5) < .3 && lz > .4 && lz < 1.3;
          if (panel && fz < dark) put(i, 255, 252, 222, lit * (.45 + .55 / (1 + rd * .05))); else if (panel) put(i, 90, 84, 60, lit * .5);
          else { const e = Math.min(mod(fx * 2, 1), mod(fz * 2, 1)) < .035 * Math.min(1, 6 / rd); put(i, 226, 192, 104, l * (e ? .72 : .92)); }
        } else { const n = hash(Math.floor(fx * 70) * 1.7 + Math.floor(fz * 70) * 9.3); put(i, 150, 116, 52, l * (.74 + .24 * n * Math.min(1, 4 / rd))); }
      }
    }
  }
  rc.getContext('2d').putImageData(rim, 0, 0); g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(rc, 0, 0, W, H); g.restore();
}
// Draws on the far wall: inside fn, 1 unit is the wall height and (0, 0) is its centre.
function onWall(d, fn, px = 0) { const s = RS * 2 / d; g.save(); g.translate(540 - px * s, 960); g.scale(s / 1000, s / 1000); fn(); g.restore(); }

// ---------- helpers ----------
function pic(m, scale, fx, fy, sx = 540, sy = 960) { g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore(); }
function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, c = '12,8,2') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function floor(y0, y1, a = .96) { shade(y0, y1, 0, a); g.fillStyle = `rgba(12,8,2,${a})`; g.fillRect(0, y1 - 1, W, H - y1 + 1); }
// Poster capitals: fitted to a width, then stretched to a height. y is the baseline.
function tall(s, x, y, w, h, color = DARK, heavy = 0, font = 'bold') { const size = 300, m = measure(s, size, font) + size * .04; g.save(); g.translate(x, y); g.scale(w / m, h / (size * .727)); setFont(font, size); g.textAlign = 'center'; g.lineJoin = 'round'; g.strokeStyle = color; g.lineWidth = heavy; if (heavy) g.strokeText(s, size * .02, 0); text(s, size * .02, 0, size, { font, align: 'center', color }); g.restore(); }
function slam(t, t0, x, y, fn, from = 1.25) { if (t < t0) return; const k = from + (1 - from) * out(prog(t, t0, .28)); g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
function man(m, cx, top, w, o = {}) { g.save(); g.imageSmoothingQuality = 'high'; g.shadowColor = o.shadow || 'rgba(40,24,0,.55)'; g.shadowBlur = o.blur ?? 50; g.drawImage(m, cx - w / 2, top, w, w * m.height / m.width); g.restore(); }
function tag(s, cx, y, size, box = DARK, color = LAMP, font = 'bold') { const w = measure(s, size, font); g.fillStyle = box; g.fillRect(cx - w / 2 - size * .28, y - size * .93, w + size * .56, size * 1.24); text(s, cx, y, size, { font, color, align: 'center' }); }
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 34 : 25, { font: 'mono', align: 'center', color: LAMP, alpha: .85, ...o }); }
const KP = 'Kane Parsons, 2026. Photo: Macfarlane Bros, CC BY 4.0';

const scenes = [
  [0, t => { // This movie made four hundred million dollars.
    hall({ pz: t * .22, end: 30 }); tall('BACKROOMS', 540, 545, 990, 325, DARK, 7);
    man(img.kp1, 540, 506 - t * 3, 930 + t * 6); floor(1180, 1560);
    if (t < .85) tag('AGE 20', 540, 1190, 132, LAMP, DARK);
    else line([['This', .85, lb], ['movie', .85, lb], ['made', .85, lb]], 540, 1195, 100, t, .4);
    const k = t < .85 ? 1 : 1.12 - .12 * out(prog(t, .85, .3)); g.save(); g.translate(540, 1436); g.scale(k, k); g.shadowColor = DARK; g.shadowBlur = 40; tall('$400M', 0, 0, 900, 196, '#ffd84a', 8); g.restore();
    if (t >= 1.63) tag('in tickets, worldwide', 540, 1518, 60, WINE); note(t < .85 ? 'Drawn corridor' : KP);
  }],
  [2.75, t => { // And its director was twenty.
    const u = t - 2.75; fill(WINE); for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#7c1a27' : '#64111c'; g.fillRect(i * 90, 0, 90, H); }
    const hit = t >= 3.91; if (hit) slam(t, 3.91, 540, 880, () => tall('20', 0, 0, 1000, 600, '#ffd84a'));
    man(img.kp3, 540, (hit ? 610 : 480) - u * 10, (hit ? 960 : 1050) + u * 20, { shadow: 'rgba(20,0,0,.7)' }); floor(1300, 1650);
    line([['And', 2.91], ['its', 3.06], ['director', 3.21], ['was', 3.69]], hit ? OFF : 540, 370, 112, t); if (!hit) tag('Kane Parsons', 540, 1480, 110, LAMP, DARK); else line([['twenty', 3.91, { ...lb, font: 'serif', k: 1.3 }], ['years', 4.1, lb], ['old', 4.1, lb]], 540, 1480, 112, t, .4);
    note(KP);
  }],
  [4.75, t => { // It's Backrooms.
    const u = t - 4.75, d = 5.2 - 3.2 * inout(prog(u, 0, 1.3)) - u * .1; hall({ pz: 20 - d, end: 20 });
    onWall(d, () => tall('BACKROOMS', 0, 130, 1500 * .92, 340, DARK)); line([["It's", 4.81, lb]], 540, 420, 130, t); tag('in theaters May 2026', 540, 1480, 70, DARK); note('Drawn corridor, not a film still');
  }],
  [6, t => { // Kane Parsons first made it as a YouTube series.
    const u = t - 6;
    if (t < 7.6) { hall({ pz: 3 + u * .3, yaw: .1, end: 40 }); man(img.kp1, 540, 560, 1040 + u * 30); shade(150, 700, .0, 0); floor(1280, 1640);
      line([['Kane', 6.07, { ...db, font: 'bold' }], ['Parsons', 6.39, { ...db, font: 'bold' }]], 540, 420, 150, t, .36); line([['first', 6.9, lb], ['made', 7.23, lb], ['it', 7.45, lb]], 540, 1480, 116, t, .4); note(KP); return; }
    fill('#20180a'); dots(50, 210, 980, 1500, 70, t, WALL); // a video player drawn from scratch
    const p = out(prog(t, 7.6, .3)), y0 = 620, h = 620; g.save(); g.translate(540, y0 + h / 2); g.scale(.86 + .14 * p, .86 + .14 * p); g.translate(-540, -(y0 + h / 2)); g.fillStyle = LAMP; g.fillRect(40, y0 - 16, 1000, h + 130);
    g.save(); g.beginPath(); g.rect(56, y0, 968, h); g.clip(); g.translate(0, y0 + h / 2 - 960); hall({ pz: 8 + (t - 7.6) * 1.3, px: .25, yaw: -.12, end: 60, lit: .85 }); g.restore();
    g.fillStyle = 'rgba(27,19,5,.75)'; g.beginPath(); g.arc(540, y0 + h / 2, 88, 0, 7); g.fill(); g.fillStyle = LAMP; g.beginPath(); g.moveTo(510, y0 + h / 2 - 46); g.lineTo(510, y0 + h / 2 + 46); g.lineTo(592, y0 + h / 2); g.fill();
    g.fillStyle = '#b8ad88'; g.fillRect(80, y0 + h + 48, 920, 14); g.fillStyle = WINE; g.fillRect(80, y0 + h + 48, 920 * prog(t, 7.6, 2.2), 14); square(80 + 920 * prog(t, 7.6, 2.2), y0 + h + 55, 38, WINE); g.restore();
    line([['as', 7.55], ['a', 7.67], ['YouTube', 7.71, { font: 'bold' }]], 540, 400, 124, t); line([['series', 8.21, { font: 'serif', color: '#ffd84a' }]], 540, 545, 170, t); note('Drawn scene, not from the series', 1450);
  }],
  [9.25, t => { // He was sixteen when he posted the first episode.
    const u = t - 9.25;
    if (t < 10.36) { fill(MOSS); for (let y = 0; y < H; y += 96) { g.fillStyle = 'rgba(20,24,4,.18)'; g.fillRect(0, y, W, 48); }
      const n = Math.round(lerp(20, 16, prog(t, 9.3, .25))); tall(String(n), 540, 1260, 960, 720, n === 16 ? '#ffd84a' : LAMP); line([['He', 9.31, db], ['was', 9.37, db]], 540, 400, 130, t, .4); line([['sixteen', 9.49, { ...lb, font: 'serif', k: 1.25 }]], 540, 1460, 130, t); return; }
    fill('#080704'); pic(tone.laptop, 1.5 + (t - 10.36) * .05, 860, 640, 540, 1010); shade(0, 800, .9, 0); shade(1200, 1920, 0, .95);
    line([['when', 10.36], ['he', 10.47], ['posted', 10.55]], 540, 360, 124, t); line([['the', 10.98], ['first', 11.05, { font: 'serif', k: 1.2, color: '#ffd84a' }], ['episode', 11.44]], 540, 510, 124, t);
    if (t > 10.6) { const p = out(prog(t, 10.6, .3)); g.save(); g.globalAlpha = p; tag('January 7, 2022', 540, 1480, 104, LAMP, DARK); g.restore(); } note('Stock photo');
  }],
  [12.5, t => { // Then A24 gave him a movie. It cost about ten million dollars.
    const u = t - 12.5;
    if (t < 14.6) { pic(tone.seats, 1.9 + u * .04, 800, 620, 540, 1000); shade(0, 900, .75, 0);
      slam(t, 12.65, 540, 660, () => tall('A24', 0, 0, 860, 330, LAMP)); man(img.kp3, 540, 720 + 900 * (1 - out(prog(t, 13.2, .35))), 880 + u * 12, { shadow: 'rgba(0,0,0,.8)' }); floor(1300, 1620);
      line([['Then', 12.56]], 540, 270, 96, t); line([['gave', 13.33, lb], ['him', 13.62, lb], ['a', 13.74, lb], ['movie', 13.77, { ...lb, font: 'serif', k: 1.15 }]], 540, 1480, 112, t, .4); note(KP); return; }
    const d = 3.4 - 1.5 * out(prog(t, 14.6, 1.1)) - (t - 14.6) * .06; hall({ pz: 20 - d, end: 20 }); onWall(d, () => { if (t >= 15.37) tall('$10M', 0, 230, 1300, 480, WINE); else text('?', 0, 170, 520, { font: 'bold', align: 'center', color: WINE }); });
    line([['It', 14.65, db], ['cost', 14.76, db], ['about', 15.06, db]], 540, 400, 116, t, .4); line([['ten', 15.37, lb], ['million', 15.66, lb], ['dollars', 16.04, lb]], 540, 1395, 112, t, .4); if (t > 15.37) tag('reported budget', 540, 1512, 58, WINE); note('Drawn corridor');
  }],
  [17, t => { // It opened to a hundred and eighteen million, worldwide.
    const u = t - 17;
    if (t < 18.73) { pic(tone.audience, 1.75 + u * .05, 800, 620, 540, 1080); shade(0, 1000, .9, 0); shade(1250, 1920, 0, .95);
      line([['It', 17.06], ['opened', 17.19], ['to', 17.55]], 540, 330, 124, t); if (t >= 17.75) tall('$' + Math.round(lerp(1, 118, out(prog(t, 17.75, .9)))) + 'M', 540, 760, 960, 330, '#ffd84a'); note('Stock photo of an audience'); return; }
    fill(WALL); for (let i = 0; i < 24; i++) if (i % 2) { g.fillStyle = 'rgba(120,80,0,.10)'; g.fillRect(i * 45, 0, 45, H); }
    const base = 1330, un = 6.6, p = out(prog(t, 18.73, .5)), h = 118 * un * p; g.fillStyle = 'rgba(90,60,0,.35)'; g.fillRect(0, base, W, H - base); g.fillStyle = '#8d6a24'; g.fillRect(0, base, W, 16);
    g.fillStyle = DARK; g.fillRect(110, base - 10 * un, 300, 10 * un); text('$10M', 260, base - 90, 104, { font: 'bold', align: 'center', color: DARK }); g.fillStyle = WINE; g.fillRect(480, base - h, 490, h); if (p > .5) { tall('$118M', 725, base - h + 230, 440, 180, '#ffd84a'); text('opening', 725, base - h + 320, 72, { font: 'bold', align: 'center', color: LAMP }); text('weekend', 725, base - h + 396, 72, { font: 'bold', align: 'center', color: LAMP }); }
    text('budget', 260, base + 85, 62, { font: 'bold', align: 'center', color: DARK }); text('tickets sold', 725, base + 85, 62, { font: 'bold', align: 'center', color: DARK });
    line([['million,', 18.73, db], ['worldwide', 19.41, wn]], 540, 420, 116, t, .4); note('Budget as reported. Opening weekend ticket sales', 1500, { color: DARK });
  }],
  [20.5, t => { // That made him the youngest director ever to open a movie at number one in North America.
    const u = t - 20.5;
    if (t < 22.63) { fill('#b98a1c'); const r = g.createRadialGradient(540, 900, 50, 540, 900, 1100); r.addColorStop(0, '#ffdf6a'); r.addColorStop(1, '#a87610'); g.fillStyle = r; g.fillRect(0, 0, W, H); g.save(); g.translate(540, 960); g.rotate(u * .05); g.fillStyle = 'rgba(109,20,32,.13)'; for (let i = 0; i < 14; i++) { g.rotate(Math.PI / 7); g.beginPath(); g.moveTo(0, 0); g.lineTo(-150, -1500); g.lineTo(150, -1500); g.fill(); } g.restore();
      man(img.kp1, 540, 690, 1040 + u * 26); floor(1290, 1640); line([['That', 20.56, ink], ['made', 20.69, ink], ['him', 20.97, ink], ['the', 21.23, ink]], 540, 330, 104, t); slam(t, 21.34, 540, 590, () => tall('YOUNGEST', 0, 0, 990, 210, WINE)); line([['director', 21.86, lb], ['ever', 22.39, { ...lb, font: 'serif', k: 1.2 }]], 540, 1480, 124, t, .4); note(KP); return; }
    fill(WINE); for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#7c1a27' : '#64111c'; g.fillRect(i * 90, 0, 90, H); }
    if (t < 24.89) { line([['to', 22.63], ['open', 22.75], ['a', 23.13], ['movie', 23.17], ['at', 23.77]], 540, 340, 112, t); const one = t >= 23.89; if (one) slam(t, 23.89, 540, 880, () => tall('No. 1', 0, 0, 990, 450, '#ffd84a')); man(img.kp3, 540, (one ? 700 : 560) - (t - 22.63) * 8, one ? 900 : 1000, { shadow: 'rgba(20,0,0,.8)' }); floor(1300, 1640); if (one) line([['number', 23.89, lb], ['one', 24.13, lb]], 540, 1480, 124, t, .4); note(KP); return; }
    line([['in', 24.89], ['North', 25.0, { font: 'bold' }], ['America', 25.3, { font: 'bold' }]], 540, 360, 124, t); // a drawn ticket
    const k = out(prog(t, 24.89, .3)); g.save(); g.translate(540, 900 + 160 * (1 - k)); g.rotate(-.05 + (t - 24.89) * .012); g.shadowColor = 'rgba(20,0,0,.6)'; g.shadowBlur = 50; g.fillStyle = '#ffd84a'; g.fillRect(-480, -310, 960, 620); g.shadowBlur = 0; g.fillStyle = WINE; for (let i = 0; i < 9; i++) { for (const s of [-480, 480]) { g.beginPath(); g.arc(s, -272 + i * 68, 19, 0, 7); g.fill(); } }
    text('BACKROOMS', 0, -185, 84, { font: 'bold', align: 'center', color: DARK }); tall('$81.4M', 0, 110, 800, 230, DARK); text('opening weekend, No. 1', 0, 220, 62, { font: 'bold', align: 'center', color: WINE }); g.restore(); note('US and Canada ticket sales', 1440, { alpha: 1 });
  }],
  [26.25, t => { // What were you doing at twenty?
    const u = t - 26.25;
    if (t < 27.02) { pic(tone.room, 1.02 + u * .04, 800, 1200, 540, 960); shade(0, 800, .55, 0); shade(1100, 1920, 0, .7); line([['What', 26.31, db], ['were', 26.42, db], ['you', 26.49, db]], 540, 420, 124, t, .4); line([['doing', 26.66, lb]], 540, 1440, 150, t, .4); note('Stock photo of an empty hall'); return; }
    const d = 3.5 - (t - 27.02) * .22, off = t > 28.45 ? 20 - 1.9 * Math.floor((t - 28.45) / .22 + 1) : 1e9; hall({ pz: 20 - d, end: 20, dark: Math.max(off, 17), lit: t > 29.1 ? .75 : 1 });
    onWall(d, () => { if (t >= 27.07) { tall('20?', 0, 330, 1180, 660, t > 28.45 ? '#ff3d2e' : WINE); } }); line([['at', 27.07, db], ['twenty?', 27.17, { ...lb, font: 'serif', k: 1.25 }]], 540, 400, 130, t, .4); if (t > 27.75) tag('Tell me below', 540, 1480, 92, DARK); note('Drawn corridor');
  }],
];
// ---------- player: this video's own transitions ----------
// door: the next scene opens like a doorway. slide: ceiling tiles drop in, column by column.
const enter = { 4.75: ['door', .32], 9.25: ['slide', .3], 12.5: ['door', .3], 17: ['slide', .3], 20.5: ['door', .3], 26.25: ['slide', .28] };
const hits = [10.36, 14.6, 18.73, 27.02], bright = [0, 4.75, 17];
function render(t) {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--;
  const [t0, fn] = scenes[i], [kind, d] = enter[t0] || []; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && t < t0 + d) {
    const p = out(prog(t, t0 - .04, d + .04)); drawTo(B, () => fn(t)); drawTo(A, () => scenes[i - 1][1](t0 - .01));
    if (kind === 'door') { const s = 1 + p * .6; g.drawImage(A, 540 - 540 * s, 960 - 960 * s, W * s, H * s); const w = W * p, h = H * (.4 + .6 * p), x = 540 - w / 2, y = 960 - h / 2; g.fillStyle = LAMP; g.fillRect(x - 14, y - 14, w + 28, h + 28); g.drawImage(B, x, y, w, h, x, y, w, h); }
    else { g.drawImage(A, 0, 0); for (let c = 0; c < 6; c++) { const q = out(prog(t, t0 - .04 + c * .02, d - .1)), h = H * q; g.drawImage(B, c * 180, H - h, 180, h, c * 180, 0, 180, h); g.fillStyle = LAMP; if (q < 1) g.fillRect(c * 180, h - 10, 180, 10); } }
  } else fn(t);
  for (const h of hits) if (t >= h && t < h + .13) glitch((1 - (t - h) / .13) * .6, Math.floor(t * 24));
  finish(t, bright.includes(t0) ? .18 : .4);
}
window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['kp1', 'kp3'].map(k => get(k, `photos/${k}.webp`)), ...['room', 'audience', 'seats', 'laptop'].map(k => get(k, `photos/${k}.jpg`))]);
  // Soft sides and base, so the photo's own crop never shows as a hard edge.
  for (const k of ['kp1', 'kp3']) { const top = k === 'kp1' ? 84 : 0, m = { width: img[k].width, height: img[k].height - top }, c = layer(m.width, m.height), q = c.getContext('2d'); q.drawImage(img[k], 0, -top); q.globalCompositeOperation = 'destination-in'; let r = q.createLinearGradient(0, 0, m.width, 0); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(.1, '#000'); r.addColorStop(.9, '#000'); r.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = r; q.fillRect(0, 0, m.width, m.height); r = q.createLinearGradient(0, m.height * .84, 0, m.height); r.addColorStop(0, '#000'); r.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = r; q.fillRect(0, 0, m.width, m.height); img[k] = c; }
  
  tone.room = duo(img.room, '#2a1c04', '#ffe07a', 1.15, .02); tone.audience = duo(img.audience, '#140c02', '#ffcf4a', 1.5, .12); tone.seats = duo(img.seats, '#120305', '#d8404e', 1.9, .34); tone.laptop = duo(img.laptop, '#080704', '#f6e39a', 1.7, .33);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
