// "It started with chairs": 39 s vertical Short. Cuts sit on a 120 BPM grid.
// Shorts buttons cover the bottom and lower right, so key text stays above y = 1480.
const DUR = 39, FPS = 24, GREEN = '#1f8f4e', SAND = '#e39a3b';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK };

// Photo placed so that image point (fx, fy) sits at screen point (sx, sy).
function pic(key, scale, fx, fy, sx = 540, sy = 960, alpha = 1) {
  const m = tone[key]; g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
// Black-and-white photo mapped onto a two-colour ramp.
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(3,4,6,${a0})`); r.addColorStop(1, `rgba(3,4,6,${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }

// Director's chair seen from behind, with a name across the canvas.
function chair(x, y, s, name, { alpha = 1, turn = 1, ink = '#0b0d10', wood = '#8d9290', text: tc = PAPER, solid } = {}) {
  g.save(); g.translate(x, y); g.scale(s * turn, s); g.globalAlpha *= alpha; const w = solid || wood; g.lineCap = 'butt';
  const bar = (x1, y1, x2, y2, k) => { g.strokeStyle = w; g.lineWidth = k; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  bar(-150, 175, 135, 420, 17); bar(150, 175, -135, 420, 17); bar(-175, 425, 175, 425, 16); bar(-175, 170, 175, 170, 15);
  bar(-168, -165, -168, 178, 19); bar(168, -165, 168, 178, 19); bar(-196, 52, -140, 52, 18); bar(196, 52, 140, 52, 18);
  g.fillStyle = solid || ink; g.fillRect(-152, 118, 304, 62);
  g.fillStyle = solid || ink; g.fillRect(-186, -150, 372, 152); if (!solid) { g.strokeStyle = '#565c5f'; g.lineWidth = 3; g.strokeRect(-186, -150, 372, 152); }
  if (name && !solid) { const parts = name.split('|'), k = Math.min(54, 54 * 330 / Math.max(...parts.map(p => measure(p, 54, 'bold')))); parts.forEach((p, i) => text(p, 0, -74 + k * .34 + (i - (parts.length - 1) / 2) * k * 1.05, k, { font: 'bold', align: 'center', color: tc })); }
  g.restore();
}
const CAST = ['Chris|Hemsworth', 'Vanessa|Kirby', 'Anthony|Mackie', 'Sebastian|Stan', 'Letitia|Wright', 'Paul|Rudd', 'Wyatt|Russell', 'Tenoch|Huerta', 'Ebon|Moss-Bachrach', 'Simu|Liu', 'Florence|Pugh', 'Kelsey|Grammer', 'Lewis|Pullman', 'Danny|Ramirez', 'Joseph|Quinn', 'David|Harbour', 'Winston|Duke', 'Hannah|John-Kamen', 'Tom|Hiddleston', 'Patrick|Stewart', 'Ian|McKellen', 'Alan|Cumming', 'Rebecca|Romijn', 'James|Marsden', 'Channing|Tatum', 'Pedro|Pascal', 'Robert|Downey Jr.'];
function live(t, clock) {
  g.fillStyle = RED; g.fillRect(70, 230, 168, 74); if (Math.floor(t * 2) % 2) { g.beginPath(); g.fillStyle = PAPER; g.arc(106, 267, 11, 0, 7); g.fill(); } text('LIVE', 128, 283, 44, { font: 'bold' });
  text(clock, 1010, 283, 44, { font: 'mono', align: 'right' });
}
// Cut-out people. at = [head centre x, y, head width] as fractions of the photo's width and height.
const PEOPLE = { downey: [.46, .295, .42], hemsworth: [.55, .22, .33], kirby: [.5, .34, .45], mackie: [.63, .18, .28], stan: [.52, .19, .31], hiddleston: [.48, .24, .4], chalamet: [.49, .36, .4], pascal: [.5, .33, .6] };
const CREDIT = { downey: 'Gage Skidmore, CC BY-SA 2.0', hemsworth: 'Gage Skidmore, CC BY-SA 3.0', kirby: 'Jay Dixit, CC BY-SA 4.0', mackie: 'Gage Skidmore, CC BY-SA 3.0', stan: 'Gage Skidmore, CC BY-SA 3.0', chalamet: 'Harald Krichel, CC BY-SA 4.0' };
// Places a person so their head is centred on (hx, hy) and hw pixels wide.
function person(key, hx, hy, hw, { filter, src = img[key], alpha = 1 } = {}) {
  const [fx, fy, fw] = PEOPLE[key], w = hw / fw, h = w * src.height / src.width;
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; if (filter) g.filter = filter; g.drawImage(src, hx - fx * w, hy - fy * h, w, h); g.restore();
}
function credit(s, y = 1840) { text('Photo: ' + s, 540, y, 24, { font: 'mono', align: 'center', alpha: .6 }); }
function face(i, x, y, w, h) { const k = Math.min(372 / w, 340 / h); g.drawImage(img.faces, i % 7 * 372 + (372 - w * k) / 2, Math.floor(i / 7) * 340 + (340 - h * k) / 2, w * k, h * k, x, y, w, h); }
function glow(c, y = 900, r1 = 1100) { fill(INK); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, INK); g.fillStyle = r; g.fillRect(0, 0, W, H); }
const two = n => String(Math.floor(n)).padStart(2, '0'), hms = s => `${two(s / 3600)}:${two(s / 60 % 60)}:${two(s % 60)}`;

const scenes = [
  [0, t => { // This movie made one billion dollars in six days.
    fill(INK); pic('seats', 1.8 + t * .03, 800, 560, 540, 1470); shade(0, 900, .95, .35);
    decode('Avengers: Doomsday', 70, 290, 62, t, -.25, .45, { font: 'sans' }); g.fillStyle = GREEN; g.fillRect(70, 316, 560 * out(prog(t, 0, .4)), 12);
    line([['This', 0], ['movie', .2], ['made', .48]], 540, 440, 92, t);
    g.save(); g.shadowColor = '#2bd06f'; g.shadowBlur = 50; const k = 1.18 - .18 * out(prog(t, .73, .35));
    if (t >= .73) { g.translate(540, 745); g.scale(k, k); text('$1', 0, 40, 400, { font: 'bold', align: 'center' }); if (t >= 1.09) text('billion', 0, 235, 270, { font: 'serif', align: 'center' }); } g.restore();
    const u = 60 * (1 - out(prog(t, 0, .7))), z = 1 + t * .02; // the cast stand in front of the audience and the type
    person('pascal', 205, 1275 + u * 1.5, 250 * z); person('kirby', 875, 1270 + u * 1.5, 235 * z); person('hemsworth', 540, 1240 + u, 285 * z);
    shade(1440, 1740, 0, 1); g.fillStyle = '#030406'; g.fillRect(0, 1740, W, 180);
    line([['in', 2.01, wb], ['six', 2.12, wb], ['days', 2.46, wb]], 540, 1490, 100, t, .42);
  }],
  [3, t => { // And it started with chairs.
    const u = t - 3, z = lerp(1.15, 1.5, out(prog(t, 3, 1.6))) + u * .03; fill(INK); pic('chair', z, 505, lerp(1080, 1230, out(prog(t, 3, 1.6))), 540, 1010);
    shade(0, 800, .85, 0); shade(1400, 1920, 0, .8);
    if (t > 3.6) { const p = out(prog(t, 3.6, .35)), w = 200 * z, h = 175 * z; frame(512 - w * .82, 1112 - h * .55, w * 1.64, h * 1.1, p); }
    line([['And', 3.08], ['it', 3.17], ['started', 3.25]], 540, 420, 104, t); line([['with', 3.6], ['chairs', 3.75, { font: 'serif', k: 1.6 }]], 540, 580, 104, t);
  }],
  [5, t => { // March 2025. Marvel goes live, with names on chairs.
    const u = t - 5, i = Math.min(3, Math.floor(Math.max(0, u - .55) / .85)), v = Math.max(0, u - .55) - i * .85, k = out(i ? prog(v, 0, .3) : prog(t, 5, .3));
    const who = ['hemsworth', 'kirby', 'mackie', 'stan'], tint = ['#1c5fae', '#a3203a', '#b06a12', '#5d3a9c']; glow(tint[i], 820); dots(50, 330, 980, 900, 70, t);
    const seat = (n, dx, q) => { person(who[n], 540 + dx * 1.25, 800, 350 + (i ? v : u) * 10); chair(540 + dx, 1330, 1.72, CAST[n], { turn: q }); };
    if (i) seat(i - 1, -1150 * k, 1 - .3 * k); seat(i, 1150 * (1 - k), .7 + .3 * k);
    shade(1560, 1920, 0, .9); live(t, hms(i * 900 + u * 240)); corners(50, 200, 980, 1400, '#cfd2cc', 44); credit(CREDIT[who[i]]);
    line([['March', 5.1, wb], ['2025', 5.33, { ...wb, font: 'num', k: .85 }]], t < 6.55 ? 540 : -2000, 440, 88, t, .42);
    line([['Marvel', 6.59, wb], ['goes', 6.95, wb], ['live', 7.2, { box: RED }]], t < 7.56 ? 540 : -2000, 440, 88, t, .42);
    line([['with', 7.58, wb], ['names', 7.74, wb], ['on', 8.08, wb], ['chairs', 8.21, wb]], 540, 440, 88, t, .42);
  }],
  [9, t => { // 27 names. Nearly five and a half hours.
    fill('#0a0c0f'); const p = prog(t, 9.05, 1.7), n = Math.floor(27 * p); live(t, hms(19620 * inout(p)));
    cam(1 + (t - 9) * .012, 0, 0, () => CAST.forEach((c, i) => {
      const last = i === 26, w = last ? 776 : 188, h = 170, x = 50 + (i % 5) * 196, y = 330 + Math.floor(i / 5) * 178;
      if (i >= n) { g.fillStyle = 'rgba(243,243,236,.08)'; g.fillRect(x, y, w, h); return; }
      if (prog(t, 9.05 + i / 27 * 1.7, .14) < 1) { g.fillStyle = PAPER; g.fillRect(x, y, w, h); return; }
      if (last) { g.fillStyle = RED; g.fillRect(x, y, w, h); text('The last chair', x + 40, y + 108, 74, { font: 'bold' }); text('?', x + 680, y + 135, 150, { font: 'num', align: 'center' }); return; }
      face(i, x, y, w, h - 30); const s = c.split('|')[1]; g.fillStyle = 'rgba(5,7,10,.78)'; g.fillRect(x, y + h - 34, w, 34); text(s, x + w / 2, y + h - 9, Math.min(28, 28 * 172 / measure(s, 28, 'bold')), { font: 'bold', align: 'center' });
    }));
    line([['27', 9.1, { font: 'num', k: 1.1, color: ORANGE }], ['names', 9.68]], t < 10.42 ? 540 : -2000, 1510, 104, t);
    line([['Nearly', 10.46], ['5½', 10.75, { color: ORANGE }], ['hours', 11.6, it]], 540, 1510, 104, t);
  }],
  [12.5, t => { // 275 million views
    const u = t - 12.5, k = out(prog(t, 12.5, .4)); g.fillStyle = BLUE; g.fillRect(0, 0, W, H); dots(50, 210, 980, 1500, 70, t);
    g.save(); g.transform(1, 0, -.12, 1, 95, 0); text(String(Math.round(275 * out(prog(t, 12.4, .9)))), lerp(-700, 95, k) + u * 8, 780, 560, { font: 'bold' }); g.restore();
    line([['million', 13.81, { font: 'serif', k: 1.25 }], ['views', 14.22]], 540, 965, 150, t, .28);
    const r = out(prog(t, 12.7, .5)), y = 500 * (1 - r); person('stan', 190, 1390 + y, 215); person('mackie', 905, 1390 + y, 215); person('hiddleston', 540, 1370 + y * .7, 290 + u * 6);
    decode("Marvel Studios' biggest livestream ever", 110, 1062, 35, t, 13.3, .5, { font: 'mono' }); shade(1640, 1920, 0, .75);
  }],
  [15, t => { // The last chair? Iron Man. Back, as Doctor Doom.
    const hit = t >= 16.75, man = t >= 15.98;
    if (!man) { glow('#3a4044', 900, 700); const z = 2 + (t - 15) * .09; for (const [a, b] of [[-8, 0], [8, 0], [0, -8], [0, 8]]) chair(540 + a, 1010 + b, z, '', { solid: PAPER }); chair(540, 1010, z, ''); text('?', 540, 960, 240, { font: 'bold', align: 'center' }); line([['The', 15.1], ['last', 15.2, it], ['chair?', 15.49]], 540, 430, 116, t); crosses(t); return; }
    glow(hit ? '#16823f' : '#b3271c', 760, 1250); const k = 1.12 - .12 * out(prog(t, hit ? 16.75 : 15.98, .35));
    g.save(); g.translate(540, 520); g.scale(k, k); if (hit) { g.shadowColor = '#2bd06f'; g.shadowBlur = 60; text('Doom', 0, 130, 440, { font: 'goth', align: 'center', color: '#7dffb0' }); } else { text('IRON', 0, -30, 330, { font: 'bold', align: 'center', color: '#ffc545' }); text('MAN', 0, 235, 330, { font: 'bold', align: 'center', color: '#ffc545' }); } g.restore();
    const z = (t - 15.98) * 14 + (hit ? 26 : 0); person('downey', 505, hit ? 985 : 1010, 455 + z, hit ? { src: tone.downey } : {}); shade(1480, 1920, 0, .95);
    decode('Robert Downey Jr.', 215, 1400, 84, t, 16.0, .35, { font: 'bold' }); credit(CREDIT.downey);
    if (hit) line([['back', 16.77, bb], ['as', 17.17, bb], ['Doctor', 17.33, { box: GREEN }], ['Doom', 17.66, { box: GREEN }]], 540, 1510, 84, t, .42);
    crosses(t);
  }],
  [18.5, t => { // Four teasers. Cinemas first. A new one every week.
    const u = t - 18.5; fill('#020607'); const z = 1.6 + u * .025, X = x => 540 + (x - 655) * z, Y = y => 760 + (y - 330) * z; pic('screen', z, 655, 330, 540, 760);
    const i = Math.min(3, Math.floor(Math.max(0, u - .3) / .9)), q = [[327, 149], [974, 171], [967, 469], [348, 519]].map(([x, y]) => [X(x), Y(y)]);
    const c = drawTo(layer(640, 340), () => { g.fillStyle = '#06100b'; g.fillRect(0, 0, 640, 340); const r = g.createRadialGradient(320, 170, 10, 320, 170, 380); r.addColorStop(0, '#1d6b3d'); r.addColorStop(1, '#04100a'); g.fillStyle = r; g.fillRect(0, 0, 640, 340);
      const T = [[27], [0], [19, 20, 23], [4, 16, 8]][i], w = T.length > 1 ? 640 / 3 : 340; T.forEach((n, j) => face(n, T.length > 1 ? j * w : 300, 0, w - (T.length > 1 ? 4 : 0), 340)); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#b9e3c9'; g.fillRect(0, 0, 640, 340); g.globalCompositeOperation = 'source-over';
      if (T.length === 1) { text('Teaser', 26, 90, 58, { font: 'bold' }); text(i + 1 + '/4', 26, 190, 100, { font: 'num' }); text(['Chris Evans', 'Chris Hemsworth'][i], 26, 300, 34, { font: 'bold' }); } else { g.fillStyle = 'rgba(2,6,7,.78)'; g.fillRect(0, 270, 640, 70); text(['3/4  Stewart, McKellen, Marsden', '4/4  Wright, Duke, Moss-Bachrach'][i - 2], 320, 316, 33, { font: 'bold', align: 'center' }); } });
    if ((u - .3) - i * .9 < .08 && u > .3) { g.fillStyle = PAPER; g.beginPath(); q.forEach((p, j) => j ? g.lineTo(...p) : g.moveTo(...p)); g.fill(); }
    else for (const [a, b, d, S] of [[0, 1, 3, 0], [2, 3, 1, 1]]) { // two triangles give a close perspective fit
      const [P, Q, R] = [q[a], q[b], q[d]]; g.save(); g.beginPath(); g.moveTo(...P); g.lineTo(...Q); g.lineTo(...R); g.closePath(); g.lineWidth = 2; g.clip();
      S ? g.setTransform((P[0] - Q[0]) / 640, (P[1] - Q[1]) / 640, (P[0] - R[0]) / 340, (P[1] - R[1]) / 340, Q[0] + R[0] - P[0], Q[1] + R[1] - P[1]) : g.setTransform((Q[0] - P[0]) / 640, (Q[1] - P[1]) / 640, (R[0] - P[0]) / 340, (R[1] - P[1]) / 340, P[0], P[1]); g.drawImage(c, 0, 0); g.restore(); }
    shade(0, 470, 1, 0); shade(1250, 1920, 0, 1);
    line([['Then', 18.6], ['four', 18.79, { color: '#5fe0d0' }], ['teasers', 19.05]], 540, 330, 104, t);
    line([['Cinemas', 19.84, wb], ['first', 20.28, wb]], 540, 1240, 92, t, .42); line([['A', 20.95, bb], ['new', 21.03, bb], ['one', 21.2, bb], ['every', 21.43, bb], ['week', 21.77, bb]], 540, 1385, 80, t, .42);
  }],
  [23, t => { // Then Dune opened the same day. It got its own name: Dunesday.
    const u = t - 23, z = 1.24 + u * .02, hit = t >= 26; fill('#e8b36a'); pic('dune', z, 905, 830, 520, 1010);
    const m = out(prog(t, 26, .35)), big = (s, x, y, size) => text(s, x, y, size, { font: 'bold', color: '#7a2c0c', align: 'center' });
    if (!hit) { const k = out(prog(t, 23.2, .5)); g.save(); g.globalAlpha = k; big('DUNE', 540, 830 - 90 * k, 390); g.restore(); }
    else { big('DUNES', 540, lerp(740, 480, m), 320); if (m > .25) big('DAY', 540, 765, 350); }
    pic('duneFront', z, 905, 830, 520, 1010); person('chalamet', 582, 1040 + (hit ? 130 * m : 0) + 500 * (1 - out(prog(t, 23.3, .5))), 390 + u * 8); shade(1500, 1920, 0, .8);
    if (t > 23.6) credit(CREDIT.chalamet);
    line([['Then', 23.1, bb], ['Dune', 23.27, bb], ['opened', 23.61, bb]], hit ? -2000 : 540, 300, 88, t, .42); line([['the', 23.96, bb], ['same', 24.03, { box: '#7a2c0c' }], ['day', 24.37, { box: '#7a2c0c' }]], t < 24.95 ? 540 : -2000, 1500, 88, t, .42);
    line([['It', 24.98, bb], ['got', 25.07, bb], ['its', 25.25, bb], ['own', 25.38, bb], ['name', 25.62, bb]], 540, 1500, 84, t, .42);
    if (t > 23.9) { g.fillStyle = 'rgba(5,7,10,.82)'; g.fillRect(312, 1572, 456, 66); } decode('Timothée Chalamet', 330, 1622, 50, t, 23.9, .4, { font: 'bold' });
  }],
  [27, t => { // A $50 popcorn bucket shaped like an IMAX projector
    const u = t - 27; fill(INK); pic('popcorn', .86 + u * .025, 800, 1500, 540, 1230); shade(0, 520, .95, .8); shade(520, 900, .8, 0); shade(1420, 1920, 0, .9);
    line([['Dune', 27.1], ['sold', 27.3], ['a', 27.66]], 540, 310, 88, t); if (t > 27.69) { const k = 1.25 - .25 * out(prog(t, 27.69, .3)); g.save(); g.translate(540, 610); g.scale(k, k); g.shadowColor = '#ff9d2e'; g.shadowBlur = 45; text('$50', 0, 0, 300, { font: 'bold', align: 'center' }); g.restore(); }
    line([['popcorn', 28.3, it], ['bucket', 28.82, it]], 540, 735, 120, t);
    line([['shaped', 29.33, wb], ['like', 29.7, wb], ['a', 29.86, wb]], 540, 1290, 80, t, .42); line([['projector', 29.92, { box: '#b3480c' }]], 540, 1420, 92, t, .42);
    g.fillStyle = 'rgba(3,4,6,.8)'; g.fillRect(230, 1478, 620, 50); text('Stock photo, not the real bucket', 540, 1513, 30, { font: 'mono', align: 'center', color: '#e8dccb' });
  }],
  [30.5, t => { // Together: the biggest box office weekend in US history
    fill('#efeee8'); g.strokeStyle = '#d8d7cf'; g.lineWidth = 2; for (let x = 0; x < W; x += 108) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = (t * 12) % 108; y < H; y += 108) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const ink = { color: INK }; line([['The', 31.56, ink], ['biggest', 31.65, { ...it, color: RED }], ['weekend', 32.06, ink]], 540, 330, 104, t); line([['The', 30.6, ink], ['result?', 30.68, ink]], t < 31.5 ? 540 : -2000, 330, 104, t); line([['in', 32.57, ink], ['US', 32.68, ink], ['box', 33.08, ink], ['office', 33.5, ink], ['history', 33.86, ink]], 540, 450, 88, t);
    const bar = (x, v, name, c, t0, who, hx, hy, hw) => { const p = out(prog(t, t0, .9)), h = v / 365 * 680 * p, y = 1290 - h; g.save(); g.beginPath(); g.rect(x - 60, 0, 450, 1290); g.clip(); // each lead rises with their bar
      if (who === 'chalamet') { g.save(); g.beginPath(); g.rect(x - 60, 0, 450, y); g.clip(); person(who, x + 165, y + hy, hw); g.restore(); } g.fillStyle = c; g.fillRect(x, y, 330, h); g.beginPath(); g.rect(x, y - 400, 330, h + 400); g.clip(); if (who === 'downey') person(who, x + hx, y + hy, hw); g.restore();
      if (p > 0) { text('$' + Math.round(v * p) + 'M', x + 165, 1270, 84, { font: 'num', align: 'center', color: PAPER }); text(name, x + 165, 1360, 54, { font: 'bold', color: INK, align: 'center' }); } };
    bar(170, 365, 'Doomsday', GREEN, 30.7, 'downey', 150, 150, 200); bar(580, 78, 'Dune 3', '#a8621a', 31.0, 'chalamet', 0, -95, 150); g.fillStyle = INK; g.fillRect(110, 1290, 860, 6);
    if (t > 32.7) { const p = out(prog(t, 32.7, .4)); frame(575, 640, 400, 240, p, INK); text('All films', 775, 710, 40, { font: 'mono', color: INK, align: 'center', alpha: p }); text('~$460M', 775, 815, 92, { font: 'bold', color: RED, align: 'center', alpha: p }); }
    text('US and Canada, opening weekend estimates', 540, 1450, 32, { font: 'mono', color: '#5b5f60', align: 'center', alpha: prog(t, 31.4, .3) });
  }],
  [34.5, t => { // They didn't just sell two movies. They made the wait the show.
    fill(INK); const u = t - 34.5; pic('friends', 1.72 + u * .02, 720, 690, 540, 1330, .8 * prog(t, 34.5, .6)); shade(0, 1150, 1, .15); shade(1500, 1920, 0, .95);
    const soft = (words, y, size, dim) => { const m = words.map(([s, , o = {}]) => measure(s, size * (o.k || 1), o.font)); let x = 540 - (m.reduce((a, b) => a + b) + size * .28 * (words.length - 1)) / 2;
      words.forEach(([s, t0, o = {}], i) => { const p = prog(t, t0, .3); if (p) text(s, x, y, size * (o.k || 1), { font: o.font, color: o.color, blur: (1 - p) * 14, alpha: p * dim }); x += m[i] + size * .28; }); }, d = 1 - .55 * prog(t, 36.3, .4);
    soft([['They', 34.6], ["didn't", 34.68], ['just', 34.85]], 400, 100, d); soft([['sell', 35.07], ['two', 35.29], ['movies.', 35.47]], 520, 100, d);
    soft([['They', 36.27], ['made', 36.35], ['the', 36.6]], 720, 112, 1); soft([['wait', 36.66, { font: 'serif', k: 1.5, color: '#ffd08a' }], ['the', 37.02], ['show.', 37.11, { font: 'serif', k: 1.5, color: '#ffd08a' }]], 880, 112, 1);
    const f = prog(t, 38.7, .3); if (f) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
  }],
];
const enter = { 3: ['blocks', .3], 5: ['stairs', .5], 9: ['blocks', .3], 15: ['threshold', .35], 18.5: ['blocks', .35], 23: ['threshold', .45], 27: ['blocks', .3], 30.5: ['blocks', .3], 34.5: ['threshold', .4] };
const hits = [.73, 12.5, 15.98, 16.75, 26], bright = [12.5, 23, 30.5];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode().then(() => img[id] = im, () => {}); };
  await Promise.all(['seats', 'chair', 'screen', 'dune', 'popcorn', 'friends'].map(k => get(k, `photos/${k}.jpg`)).concat(get('faces', 'photos/faces.jpg'), Object.keys(PEOPLE).map(k => get(k, `photos/${k}.webp`))));
  const soft = (im, f) => { const c = layer(im.width, im.height), q = c.getContext('2d'); q.filter = f; q.drawImage(im, 0, 0); return c; };
  tone.downey = duo(img.downey, '#02130a', '#c4ffd9', 1.35, .1);
  tone.seats = duo(img.seats, '#030405', '#c9f2d8', 1.5, .02); tone.chair = soft(img.chair, 'contrast(1.1) saturate(1.1)'); tone.screen = soft(img.screen, 'contrast(1.1) brightness(.85)');
  tone.dune = duo(img.dune, '#4a1604', '#ffd394', 1.5, -.08); tone.dune.getContext('2d').drawImage(tone.dune, 995, 530, 175, 304, 818, 530, 175, 304); // sky over the walker
  tone.popcorn = soft(img.popcorn, 'contrast(1.05)'); tone.friends = soft(img.friends, 'brightness(1.25) contrast(1.05)');
  // Foreground of the dune photo: the sand, so type can sit behind it.
  const c = layer(img.dune.width, img.dune.height), q = c.getContext('2d'); q.drawImage(tone.dune, 0, 0); const im = q.getImageData(0, 0, c.width, c.height);
  for (let i = 0; i < 835 * c.width * 4; i += 4) im.data[i + 3] = 0;
  q.putImageData(im, 0, 0); tone.duneFront = c; render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
