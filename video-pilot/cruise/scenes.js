// "Tom Cruise's $100M bet": 25 s vertical Short. Sunset sky and cockpit instruments; a jet sweep carries each cut.
// Words sit on the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 25, FPS = 24, NIGHT = '#07131d', DEEP = '#0b3a47', AMBER = '#ff9a3c', SUN = '#ffd27a', EMBER = '#e2501f', HUD = '#a4ff6b';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: NIGHT }, sb = { box: SUN, color: INK }, OFF = -3000;

function pic(m, scale, fx, fy, sx = 540, sy = 960, alpha = 1) { // image point (fx, fy) sits at screen point (sx, sy)
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function grad(y0, y1, stops) { const r = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([p, c]) => r.addColorStop(p, c)); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function shade(y0, y1, a0, a1, c = '4,12,19') { grad(y0, y1, [[0, `rgba(${c},${a0})`], [1, `rgba(${c},${a1})`]]); }
function sunset(sunY = 820, r = 430) {
  grad(0, H, [[0, '#10304a'], [.2, '#6e4a5e'], [.38, '#dd7c47'], [.6, '#f2672a'], [.8, '#7e2413'], [1, '#1b0c10']]);
  const q = g.createRadialGradient(540, sunY, r * .6, 540, sunY, r * 2.1); q.addColorStop(0, 'rgba(255,214,130,.85)'); q.addColorStop(1, 'rgba(255,160,70,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  g.fillStyle = '#ffe2a0'; g.beginPath(); g.arc(540, sunY, r, 0, 7); g.fill();
}
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 31 : 24, { font: 'mono', align: 'center', alpha: .75, ...o }); }
function fit(s, w, font = 'bold') { return 100 * w / measure(s, 100, font); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .28)); g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 50; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function plane(m, x, y, w, rot = 0, alpha = 1) { g.save(); g.globalAlpha *= alpha; g.translate(x, y); g.rotate(rot); g.imageSmoothingQuality = 'high'; const h = w * m.height / m.width; g.drawImage(m, -w / 2, -h / 2, w, h); g.restore(); }
function streaks(t, c = PAPER, n = 26, a = .35, v = 2600) { // speed lines rushing down the frame
  g.save(); g.fillStyle = c; for (let i = 0; i < n; i++) { const l = 160 + hash(i) * 420, y = (hash(i + 50) * 2600 + t * v * (.6 + hash(i + 9))) % 2700 - 500; g.globalAlpha = a * hash(i + 30); g.fillRect(hash(i + 70) * W, y, 3 + hash(i + 3) * 4, l); } g.restore();
}
// Head-up display: bank angle, pitch ladder and corner marks.
function hud(t, bank = 0, c = HUD, cy = 960, a = .8) {
  g.save(); g.globalAlpha *= a; g.save(); g.translate(540, cy); g.rotate(bank);
  for (let i = -3; i <= 3; i++) { const y = i * 190 + (t * 60) % 190, w = i % 2 ? 90 : 150; stroke([[-w - 230, y], [-230, y], [-230, y + 18]], 1, c, 4); stroke([[w + 230, y], [230, y], [230, y + 18]], 1, c, 4); }
  g.restore(); corners(60, 210, 960, 1330, c, 50); g.restore();
}
// Round cockpit gauge. v runs 0 to 1.
function dial(x, y, r, v, label) {
  g.save(); g.translate(x, y); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 50; g.shadowOffsetY = 20; g.fillStyle = '#2a3438'; g.beginPath(); g.arc(0, 0, r * 1.1, 0, 7); g.fill(); g.shadowColor = 'transparent';
  g.fillStyle = '#080d10'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = '#66757a'; g.lineWidth = 5; g.stroke();
  const a0 = -Math.PI * 1.22, sw = Math.PI * 1.44;
  for (const [f, u, c] of [[0, .3, EMBER], [.7, 1, HUD]]) { g.strokeStyle = c; g.lineWidth = r * .06; g.beginPath(); g.arc(0, 0, r * .9, a0 + sw * f, a0 + sw * u); g.stroke(); }
  for (let i = 0; i <= 20; i++) { const a = a0 + sw * i / 20, l = i % 5 ? .8 : .7; stroke([[Math.cos(a) * r * .86, Math.sin(a) * r * .86], [Math.cos(a) * r * l, Math.sin(a) * r * l]], 1, PAPER, i % 5 ? 4 : 9); }
  text('LOW', -r * .5, r * .5, r * .16, { font: 'mono', align: 'center' }); text('HIGH', r * .5, r * .5, r * .16, { font: 'mono', align: 'center' });
  label.split('|').forEach((s, i) => text(s, 0, -r * .36 + i * r * .17, r * .15, { font: 'mono', align: 'center', color: SUN }));
  g.rotate(a0 + sw * v); g.fillStyle = PAPER; g.beginPath(); g.moveTo(-r * .16, -r * .045); g.lineTo(r * .8, -4); g.lineTo(r * .8, 4); g.lineTo(-r * .16, r * .045); g.fill();
  g.fillStyle = AMBER; g.beginPath(); g.arc(0, 0, r * .1, 0, 7); g.fill(); g.restore();
}
// Airport split-flap board. cells: [character, time it lands].
function flaps(cells, cx, y, w, h, t, t0, color = PAPER) {
  const gap = 14, x0 = cx - (cells.length * (w + gap) - gap) / 2, set = '$0918M37B24';
  cells.forEach(([ch, at], i) => {
    const x = x0 + i * (w + gap), done = t >= at, k = Math.floor((t - t0) * 16), c = done ? ch : set[(k + i * 3) % set.length], f = done ? prog(t, at, .1) : ((t - t0) * 16) % 1;
    g.fillStyle = '#0a0d0f'; g.fillRect(x - 7, y - 7, w + 14, h + 14); g.fillStyle = '#1d2427'; g.fillRect(x, y, w, h);
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); text(c, x + w / 2, y + h * .5 + h * .29, Math.min(h * .82, fit(c, w * .95)), { font: 'bold', align: 'center', color: done ? color : '#9aa5a6' });
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x, y, w, h / 2); if (f < 1) { g.fillStyle = '#2b3438'; g.fillRect(x, y + h / 2 * f, w, h / 2 * (1 - f) * .7); } g.restore();
    g.fillStyle = '#05070a'; g.fillRect(x, y + h / 2 - 4, w, 8);
  });
}
function ticket(x, y, w, h, c, label, sub) { // paper ticket with a notched, perforated edge
  g.save(); g.translate(x, y); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 30; g.shadowOffsetY = 14; g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0);
  for (let i = 0; i < 9; i++) g.arc(w, h * (i + .5) / 9, h / 30, -Math.PI / 2, Math.PI / 2, true); g.lineTo(w, h); g.lineTo(0, h); for (let i = 8; i >= 0; i--) g.arc(0, h * (i + .5) / 9, h / 30, Math.PI / 2, -Math.PI / 2, true); g.closePath(); g.fill(); g.shadowColor = 'transparent';
  g.strokeStyle = 'rgba(60,20,5,.55)'; g.lineWidth = 4; g.strokeRect(26, 18, w - 52, h - 36); const L = label.split('|'), s = Math.min(h * .4, ...L.map(l => fit(l, w - 90))); L.forEach((l, i) => text(l, w / 2, h / 2 + s * .34 + (i - (L.length - 1) / 2) * s * 1.02 - (sub ? 14 : 0), s, { font: 'bold', align: 'center', color: '#3b1206' })); if (sub) text(sub, w / 2, h - 36, 26, { font: 'mono', align: 'center', color: '#3b1206' }); g.restore();
}
const NAVY = 'US Navy photo, not from the film';

const scenes = [
  [0, t => { // Tom Cruise reportedly made... (0:00 is the thumbnail)
    const z = .855 + Math.max(0, t - .9) * .012; sunset(640, 505); pic(img.can07, z, 672, 830, 566, 640);
    shade(1130, 1560, 0, .92, '27,12,16'); g.fillStyle = 'rgba(27,12,16,.92)'; g.fillRect(0, 1559, W, 361);
    g.save(); g.shadowColor = 'rgba(20,4,0,.75)'; g.shadowBlur = 34; g.shadowOffsetY = 8; text('$100M', 540, 1398, fit('$100M', 980), { font: 'bold', align: 'center', color: SUN }); g.restore();
    line([['Tom', -1, wb], ['Cruise', -1, wb]], 350, 1512, 72, t, .42); line([['reported', -1, t > .8 ? { box: EMBER } : bb]], 790, 1512, 72, t);
  }],
  [1.5, t => { // ...made a hundred million dollars from one movie.
    const u = t - 1.5; fill('#0a0512'); pic(img.jet25, 1.75 + u * .08, 640, 400, 540, 1010); shade(0, 900, 1, 0, '10,5,18'); shade(1300, 1720, 0, 1, '10,5,18'); g.fillStyle = 'rgb(10,5,18)'; g.fillRect(0, 1719, W, 201);
    hud(t, -.12 + u * .05, HUD, 1010, .5);
    line([['made', 1.53], ['a', 1.68], ['hundred', 1.72]], 540, 330, 108, t); line([['million', 2.24, { font: 'serif', k: 1.25, color: SUN }], ['dollars', 2.61, { font: 'serif', k: 1.25, color: SUN }]], 540, 470, 120, t, .26);
    const n = Math.round(1e8 * out(prog(t, 1.5, 1.2))), s = '$' + n.toLocaleString('en-US'); g.save(); g.shadowColor = '#b46bff'; g.shadowBlur = 40; text(s, 540, 720, fit('$100,000,000', 960), { font: 'bold', align: 'center' }); g.restore();
    line([['from', 3.1, wb], ['one', 3.34, wb], ['movie', 3.51, sb]], 540, 1450, 120, t, .42); note('Reported figure', 1545, { alpha: .9 }); note(NAVY);
  }],
  [4.25, t => { // Top Gun: Maverick.
    const u = t - 4.25; sunset(760, 400); const s = .94 + u * .015;
    slam('TOP GUN:', 540, 500, fit('TOP GUN:', 900), t, 4.25, { color: NIGHT }); slam('MAVERICK', 540, 730, fit('MAVERICK', 970), t, 4.88, { color: NIGHT });
    g.fillStyle = '#8f1119'; g.beginPath(); g.moveTo(0, 1500); g.lineTo(W, 1500); g.lineTo(W, H); g.lineTo(0, H); g.fill(); g.fillStyle = '#b5161f'; g.beginPath(); g.moveTo(170, 1500); g.lineTo(910, 1500); g.lineTo(1300, H); g.lineTo(-220, H); g.fill();
    g.save(); g.shadowColor = 'rgba(30,0,0,.55)'; g.shadowBlur = 30; pic(img.group, s * 1.1, 652, 942, 540, 1640); g.restore();
    note('Premiere, San Diego, May 2022', 1740, { alpha: .95 }); note('US Navy photo');
  }],
  [5.8, t => { // And he did it by taking less money up front.
    const u = t - 5.8; grad(0, H, [[0, '#0d4553'], [.55, '#1d6d74'], [1, NIGHT]]); streaks(t, PAPER, 20, .2, 900);
    const v = .92 - .76 * inout(prog(t, 6.7, .7)) + .012 * Math.sin(t * 31); dial(345, 850, 285, v, 'UP-FRONT|PAY');
    g.save(); g.shadowColor = 'rgba(2,10,14,.7)'; g.shadowBlur = 60; const k = out(prog(t, 5.8, .4)), z = .6 + u * .01; pic(img.walk, z, 660, 480, 752 + 700 * (1 - k), 1085); g.restore(); shade(1330, 1700, 0, .95); g.fillStyle = 'rgba(4,12,19,.95)'; g.fillRect(0, 1699, W, 221);
    line([['And', 5.81], ['he', 5.93], ['did', 6.02], ['it', 6.2]], 540, 310, 108, t); line([['by', 6.27], ['taking', 6.47], ['less', 6.84, { font: 'serif', k: 1.45, color: AMBER }]], 540, 450, 108, t);
    line([['money', 7.11, wb], ['up', 7.4, wb], ['front', 7.51, sb]], 540, 1500, 112, t, .42); note('US Navy photo');
  }],
  [8.5, t => { // About thirteen million, reportedly.
    const u = t - 8.5; fill('#041a22'); pic(tone.shooter, 1.62 + u * .03, 560, 420, 540, 1330); shade(560, 1150, 1, 0, '4,26,34'); shade(1500, 1920, 0, .95);
    line([['About', 8.56]], 540, 330, 120, t); flaps([['$', 8.7], ['1', 8.81], ['3', 9.0], ['M', 9.31]], 540, 430, 222, 350, t, 8.5, SUN);
    line([['reportedly', 9.72, { box: EMBER }]], 540, 930, 112, t); note('Up-front pay. Reports range from $12M to $14M', 1030, { alpha: .95 }); note(NAVY);
  }],
  [10.6, t => { // Huge for us. Small for him.
    const u = t - 10.6;
    if (t < 11.5) { g.fillStyle = AMBER; g.fillRect(0, 0, W, H); streaks(t, '#b44510', 30, .5, 1800); const s = fit('$13M', 900) * (.94 + u * .05); g.save(); g.translate(515, 1060); g.rotate(-.05); for (let i = 22; i > 0; i--) text('$13M', i * 3, i * 5, s, { font: 'bold', align: 'center', color: '#8a2f08' }); text('$13M', 0, 0, s, { font: 'bold', align: 'center', color: INK }); g.restore();
      line([['Huge', 10.7, { font: 'serif', k: 1.7, color: INK }]], 540, 560, 170, t); line([['for', 11.03, bb], ['us', 11.28, bb]], 540, 1420, 140, t, .42); return; }
    grad(0, H, [[0, '#0f5663'], [.6, '#7fb5ae'], [1, '#0b2b35']]); pic(img.can2428, .84 + (t - 11.5) * .012, 660, 700, 540, 960); shade(1300, 1720, 0, .96); g.fillStyle = 'rgba(4,12,19,.96)'; g.fillRect(0, 1719, W, 201);
    line([['Small', 11.56, { font: 'serif', k: 1.35 }], ['for', 11.97], ['him', 12.14]], 540, 340, 125, t, .28);
    const p = out(prog(t, 11.6, .35)); if (p) { stroke([[232, 1200], [330, 1300]], p, SUN, 6); g.fillStyle = SUN; g.fillRect(110, 1125, 180, 76); text('$13M', 200, 1181, 58, { font: 'bold', align: 'center', color: INK }); }
    note('Photo: Harald Krichel, CC BY-SA 4.0');
  }],
  [12.75, t => { // In return, he got a share of the ticket money.
    const u = t - 12.75, hz = 900; grad(0, hz, [[0, '#132038'], [.6, '#6b3a55'], [1, '#ff8a4a']]); g.fillStyle = '#10141c'; g.fillRect(0, hz, W, H - hz);
    g.fillStyle = '#1e242e'; g.beginPath(); g.moveTo(500, hz); g.lineTo(580, hz); g.lineTo(1250, H); g.lineTo(-170, H); g.fill();
    for (let i = 0; i < 9; i++) { const q = ((i / 9 + t * .55) % 1) ** 3, y = hz + q * 1020; for (const s of [-1, 1]) { g.save(); g.shadowColor = AMBER; g.shadowBlur = 30; g.fillStyle = SUN; g.beginPath(); g.arc(540 + s * (46 + q * 720), y, 3 + q * 16, 0, 7); g.fill(); g.restore(); } g.fillStyle = PAPER; g.beginPath(); const w = 4 + q * 46, h = 4 + q * 130; const y0 = Math.max(y, 1570); if (y + h < 1790 && y + h > y0) g.fillRect(540 - w / 2, y0, w, y + h - y0); }
    g.save(); g.beginPath(); g.rect(0, 0, W, 1330); g.clip(); g.shadowColor = 'rgba(5,8,16,.8)'; g.shadowBlur = 50; pic(img.london, .84 + u * .012, 640, 440, 540, 800 + 500 * (1 - out(prog(t, 12.75, .4)))); g.restore();
    const tear = out(prog(t, 13.98, .45)), k = out(prog(t, 13.0, .4)); g.save(); g.translate(0, 700 * (1 - k)); ticket(60 - 12 * tear, 1170, 640, 290, '#f6e3b8', 'TICKET|MONEY');
    g.save(); g.translate(700 + 34 * tear, 1170 - 46 * tear); g.rotate(.09 * tear); ticket(0, 0, 270, 290, tear > .02 ? AMBER : '#f6e3b8', tear > .02 ? 'HIS|SHARE' : 'ADMIT|ONE'); g.restore(); g.restore();
    line([['In', 12.81], ['return,', 12.94]], t < 13.6 ? 540 : OFF, 400, 130, t); line([['he', 13.67], ['got', 13.78], ['a', 13.95], ['share', 13.98, { font: 'serif', k: 1.35, color: SUN }]], t >= 13.6 ? 540 : OFF, 320, 116, t); line([['of', 14.35], ['the', 14.44], ['ticket', 14.52], ['money', 14.84]], 540, 450, 104, t);
    if (t > 14.1) note('Reports differ on his exact share', 1535, { alpha: .95 }); note('Photo: Gabriel Hutchinson, CC BY-SA 4.0');
  }],
  [15.5, t => { // If the movie flopped, so did his bet.
    const u = t - 15.5, fall = prog(t, 16.0, .7) ** 2, two = t >= 16.5; grad(0, H, [[0, '#4a0508'], [.5, '#c21d14'], [1, '#2a0305']]); streaks(-t + 40, '#ffb09a', 34, .5, 2600);
    if (!two) { hud(t, .35 + u * .25, '#ffd0b8', 1000, .55); plane(img.jet08, 540, 940 + 330 * fall, 900, .35 + .85 * out(prog(t, 15.95, .5)));
      line([['If', 15.56], ['the', 15.66], ['movie', 15.74]], 540, 330, 120, t); if (t >= 16.02) slam('flopped', 540, 600, 260, t, 16.02, { font: 'serif', color: SUN, rot: .1 }); note(NAVY); return; }
    pic(tone.sdRed, .9 + (t - 16.5) * .02, 640, 640, 550, 830); shade(1200, 1650, 0, .95, '42,3,5'); g.fillStyle = 'rgba(42,3,5,.95)'; g.fillRect(0, 1649, W, 271); hud(t, 0, '#ffd0b8', 1000, .22);
    if (Math.floor(t * 6) % 2) { g.fillStyle = SUN; g.fillRect(360, 225, 360, 92); text('PULL UP', 540, 294, 70, { font: 'mono', align: 'center', color: '#4a0508' }); } else { g.strokeStyle = SUN; g.lineWidth = 5; g.strokeRect(360, 225, 360, 92); text('PULL UP', 540, 294, 70, { font: 'mono', align: 'center', color: SUN }); }
    line([['so', 16.55, bb], ['did', 16.75, bb]], 540, 1385, 100, t, .42); line([['his', 16.89, wb], ['bet', 17.04, sb]], 540, 1520, 120, t, .42); note('US Navy photo');
  }],
  [17.75, t => { // It didn't flop.
    const u = t - 17.75; fill('#0a2a4a'); pic(img.jet16, 2.05 + u * .16, 470, 470, 540, 1050); shade(0, 800, .85, 0, '6,22,44'); shade(1350, 1920, 0, .85, '6,22,44'); streaks(t, PAPER, 16, .3);
    line([['It', 17.81], ["didn't", 17.9, { font: 'serif', k: 1.3, color: SUN }]], 540, 390, 150, t, .28); slam('flop', 540, 640, 290, t, 18.11, { glow: 'rgba(4,20,40,.9)' }); note(NAVY);
  }],
  [18.9, t => { // It made almost one and a half billion dollars.
    const u = t - 18.9; grad(0, H, [[0, '#0b4fa0'], [.55, '#5fb0e6'], [1, '#e9f3ee']]);
    g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 12; i++) { const y = (hash(i) * 2300 + t * 260 * (1 + hash(i + 4))) % 2300 - 200, x = hash(i + 8) * W, w = 160 + hash(i + 2) * 280; g.beginPath(); g.ellipse(x, y, w, 22, 0, 0, 7); g.ellipse(x + w * .2, y - 20, w * .5, 28, 0, 0, 7); g.fill(); }
    const base = 1500, top = 830, Y = v => lerp(base, top, v / 1.5), v = 1.47 * inout(prog(t, 18.75, 1.6)); // altitude scale in billions
    for (let i = 0; i <= 15; i++) { const y = Y(i / 10), big = i % 5 === 0; stroke([[big ? 70 : 110, y], [170, y]], 1, NIGHT, big ? 9 : 5); if (big && i) { text('$' + (i / 10) + 'B', 195, y + 22, 64, { font: 'bold', color: NIGHT }); g.save(); g.globalAlpha = i === 15 ? .9 : .3; g.setLineDash([22, 16]); stroke([[375, y], [1010, y]], 1, i === 15 ? EMBER : NIGHT, i === 15 ? 7 : 4); g.restore(); } } stroke([[170, base], [170, top]], 1, NIGHT, 6);
    const jx = 440 + 310 * v / 1.47, jy = Y(v) + 140, ex = jx - 95, ey = jy + 38, tr = g.createLinearGradient(330, base, jx, jy); tr.addColorStop(0, 'rgba(255,255,255,0)'); tr.addColorStop(1, 'rgba(255,255,255,.95)'); g.strokeStyle = tr; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(330, base); g.quadraticCurveTo(lerp(330, ex, .55), lerp(base, ey, .12), ex, ey); g.stroke(); g.lineCap = 'butt';
    plane(img.jet08, jx, jy, 500, -.2 + .02 * Math.sin(t * 5)); 
    line([['It', 18.92, bb], ['made', 19.04, bb], ['almost', 19.21, { box: EMBER }]], 540, 320, 96, t, .42); if (t >= 19.5) slam('$1.5', 540, 648, 320, t, 19.58, { color: PAPER, glow: 'rgba(3,30,70,.8)' });
    line([['billion', 20.17, { font: 'serif', k: 1.25, color: NIGHT }], ['dollars', 20.62, { font: 'serif', k: 1.25, color: NIGHT }]], 540, 778, 100, t, .26);
    g.fillStyle = 'rgba(7,19,29,.88)'; g.fillRect(110, 1540, 860, 62); note('Worldwide ticket sales. Not profit or his pay', 1582, { alpha: 1 }); note(NAVY, 1840, { color: NIGHT, alpha: .9 });
  }],
  [21.75, t => { // He bet on himself.
    const u = t - 21.75; fill('#1b0c10'); pic(tone.can12, 1.2 + u * .05, 760, 800, 560, 800); shade(0, 480, .9, 0, '27,12,16'); shade(1300, 1920, 0, .95, '27,12,16');
    line([['He', 21.81], ['bet', 21.88], ['on', 22.06]], 540, 330, 124, t); line([['himself', 22.15, { font: 'serif', k: 1.6, color: SUN }]], 540, 1490, 180, t); note('Photo: Gabriel Hutchinson, CC BY-SA 4.0');
  }],
  [22.85, t => { // And he won.
    const u = t - 22.85; sunset(860, 440); plane(img.jet08, lerp(-300, 1500, prog(t, 23.0, 1.9)), lerp(760, 330, prog(t, 23.0, 1.9)), 380, -.05);
    pic(img.can02, .92 + u * .012, 760, 520, 560, 830); shade(1080, 1420, 0, .95, '27,12,16'); g.fillStyle = 'rgba(27,12,16,.95)'; g.fillRect(0, 1419, W, 501);
    line([['And', 22.87, bb], ['he', 23.02, bb], ['won', 23.1, { ...sb, k: 1.25 }]], 480, 330, 110, t, .42);
    const row = (s, n, y, t0, c, size) => { const p = out(prog(t, t0, .35)); if (!p) return; g.save(); g.globalAlpha = p; text(s, 90 - 80 * (1 - p), y, 52, { font: 'bold' }); text(n, 990 + 80 * (1 - p), y + 6, size, { font: 'bold', align: 'right', color: c }); g.restore(); };
    row('Up front', '~$13M', 1300, 23.25, PAPER, 100); stroke([[90, 1345], [990, 1345]], out(prog(t, 23.4, .4)), 'rgba(243,243,236,.5)', 3); row('All in', '$100M+', 1480, 23.55, SUN, 170); if (t > 23.7) note('Press reports, 2022. Not confirmed by Cruise', 1550, { alpha: .95 }); note('Photo: Gabriel Hutchinson, CC BY-SA 4.0. Jet: US Navy');
  }],
];
const sweeps = [4.25, 8.5, 12.75, 17.75, 21.75], bumps = [1.5, 4.88, 9.31, 10.7, 11.5, 16.02, 16.5, 18.11, 19.58, 22.85], bright = [4.25, 10.6, 18.9];

// Replaces the kit's player: cuts are a slanted sweep with a jet's shadow on its edge, and hits shake the camera like turbulence.
render = function (t) {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--; const [t0, fn] = scenes[i]; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (sweeps.includes(t0) && t < t0 + .42) {
    const p = prog(t, t0, .42), x = lerp(-500, 1700, 1 - (1 - p) ** 2), s = 420; drawTo(A, () => scenes[i - 1][1](t)); drawTo(B, () => fn(t)); g.drawImage(A, 0, 0);
    const band = (a, b) => { g.beginPath(); g.moveTo(a + s, 0); g.lineTo(b + s, 0); g.lineTo(b - s, H); g.lineTo(a - s, H); g.closePath(); };
    g.save(); band(-3000, x); g.clip(); g.drawImage(B, 0, 0); g.restore(); [[-40, 0, PAPER], [-170, -70, AMBER], [-250, -215, EMBER]].forEach(([a, b, c]) => { band(x + a, x + b); g.fillStyle = c; g.fill(); }); plane(tone.jetInk, x + 60, 960 - (x - 540) * .25, 780, .1);
  } else fn(t);
  for (const h of bumps) if (t >= h && t < h + .22) { const k = 1 - (t - h) / .22, f = Math.floor(t * 24), c = layer(); c.getContext('2d').drawImage(main.canvas, 0, 0); const z = 1 + .035 * k; g.drawImage(c, W / 2 - W / 2 * z + (hash(f) - .5) * 30 * k, H / 2 - H / 2 * z + (hash(f + 7) - .5) * 30 * k, W * z, H * z); }
  finish(t, t0 === 0 ? 0 : bright.includes(t0) ? .12 : .4);
};

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['jet16', 'jet25', 'shooter', 'can12'].map(k => get(k, `photos/${k}.jpg`)), ...['can07', 'can2428', 'can02', 'walk', 'sd', 'london', 'group', 'jet08'].map(k => get(k, `photos/${k}.webp`))]);
  tone.shooter = duo(img.shooter, '#04141b', '#7fd0c8', 1.2, -.02); tone.sdRed = duo(img.sd, '#3a0306', '#ffb48a', 1.25, .06); tone.can12 = duo(img.can12, '#1b0c10', '#ffc878', 1.15, .02); tone.jetInk = duo(img.jet08, '#07131d', '#0b1a26', 1, 0);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
