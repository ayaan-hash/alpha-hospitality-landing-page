// Original characters and scene, drawn in 3D by code. render(t) draws any moment, so every frame is repeatable.
import * as THREE from 'three';
const W = 1080, H = 1920, c = document.getElementById('c'), g = c.getContext('2d'), B = .5;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => (x = clamp(x)) * x * (3 - 2 * x), mix = (a, b, k) => a + (b - a) * k, rnd = i => { const s = Math.sin(i * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };
const pop = x => x <= 0 ? 0 : x > .45 ? 1 : 1 + 2.2 * Math.pow(x / .45 - 1, 3) + 1.2 * Math.pow(x / .45 - 1, 2);
const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
const S = new THREE.Scene(); S.fog = new THREE.Fog('#c9efff', 14, 42);
const cam = new THREE.PerspectiveCamera(38, W / H, .1, 80);
S.add(new THREE.HemisphereLight('#ffffff', '#ffdfc4', 2.05)); const sun = new THREE.DirectionalLight('#fff1cf', 2.3); sun.position.set(-5, 9, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 8, bottom: -6, far: 30 }); sun.shadow.radius = 5; sun.shadow.normalBias = .03; S.add(sun); const fill = new THREE.DirectionalLight('#dff1ff', .7); fill.position.set(6, 3, 8); S.add(fill);
const mat = (color, roughness = .55, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...o }), SPH = new THREE.SphereGeometry(1, 72, 52);
const put = (p, geo, m, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, sh = true) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = sh; o.receiveShadow = true; p.add(o); return o; }, grp = (p, x = 0, y = 0, z = 0) => { const o = new THREE.Group(); o.position.set(x, y, z); p.add(o); return o; };

// sky, hills, trees, flowers
{ const k = document.createElement('canvas'); k.width = 4; k.height = 256; const x = k.getContext('2d'), l = x.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, '#46b8ff'); l.addColorStop(.6, '#a5e4ff'); l.addColorStop(1, '#e9fbff'); x.fillStyle = l; x.fillRect(0, 0, 4, 256); S.background = new THREE.CanvasTexture(k); S.background.colorSpace = THREE.SRGBColorSpace; }
const grass = mat('#7fd453', .9), sand = mat('#ffe2a3', .9), wood = mat('#d99a5b', .75), wood2 = mat('#c98748', .75), white = mat('#ffffff', .5), black = mat('#1d1530', .12), orange = mat('#ff9330', .4), pink = mat('#ff8fb4', .7);
put(S, new THREE.PlaneGeometry(80, 80), grass, 0, -.06, 0, 1, 1, 1, false).rotation.x = -Math.PI / 2;
const disc = new THREE.CircleGeometry(1, 80), rim = put(S, disc, sand, 0, -.02, 2, 4.3, 5.1, 1, false); rim.rotation.x = -Math.PI / 2;
const pondG = new THREE.RingGeometry(.001, 1, 80, 44), pondM = mat('#2fc1f2', .12, { emissive: '#0a6fb0', emissiveIntensity: .22 }), pond = put(S, pondG, pondM, 0, .04, 2, 4, 4.8, 1, false); pond.rotation.x = -Math.PI / 2; const pondP = pondG.attributes.position.array.slice();
for (const [x, y, z, r, k, col] of [[-7, -2.6, -11, 6.5, .8, '#8fdc62'], [6.5, -2.4, -13, 7, .85, '#74cb4e'], [0, -4, -19, 10, .8, '#a3e37a'], [-13, -3, -17, 9, .8, '#74cb4e']]) put(S, SPH, mat(col, .95), x, y, z, r, r * k, r * .7);
put(S, SPH, grass, 0, -.55, -5, 4.6, 1.3, 2.5);
const tree = (x, z, s, col) => { const o = grp(S, x, 0, z); o.scale.setScalar(s); put(o, new THREE.CylinderGeometry(.2, .28, 1.6, 20), wood2, 0, .8, 0); const l = mat(col, .9); put(o, SPH, l, 0, 2.3, 0, 1.05); put(o, SPH, l, -.7, 1.9, .1, .7); put(o, SPH, l, .72, 1.95, .1, .72); put(o, SPH, l, .1, 3, 0, .7); return o; };
const trees = [tree(-3.3, -6.4, 1.15, '#4dbb52'), tree(3.4, -7, 1.3, '#5fc94f'), tree(-5.6, -8.5, 1.3, '#66cf62'), tree(6.2, -9.5, 1.3, '#4dbb52')];
const flower = (x, z, col, y = -.05) => { const o = grp(S, x, y, z); put(o, new THREE.CylinderGeometry(.025, .03, .42, 8), mat('#3fa845'), 0, .2, 0); const p = mat(col, .6); for (let i = 0; i < 6; i++) put(o, SPH, p, Math.cos(i * 1.047) * .13, .46 + Math.sin(i * 1.047) * .13, 0, .085, .085, .05); put(o, SPH, mat('#ffd23f'), 0, .46, .04, .08); return o; };
const flowers = [[-2.2, -2.9, '#ff7ab5'], [2.3, -2.8, '#ffffff'], [-2.8, -2.3, '#b58bff'], [2.9, -2.2, '#ff8a5c'], [-1.75, -3.4, '#ffffff', .5], [1.8, -3.4, '#ff7ab5', .5], [-3.9, -1.2, '#ff8a5c'], [3.9, -1, '#b58bff']].map(a => flower(...a));
const dock = grp(S, 0, .62, -2.7); for (let i = 0; i < 5; i++) put(dock, new THREE.BoxGeometry(2.5, .16, .36), i % 2 ? wood : wood2, 0, 0, -.8 + i * .4); for (const x of [-1.1, 1.1]) for (const z of [-.6, .75]) put(dock, new THREE.CylinderGeometry(.11, .11, 1.1, 16), wood2, x, -.3, z);
const pad = (x, z, s) => { const o = put(S, new THREE.CircleGeometry(1, 40, .3, 5.7), mat('#46b95a', .7), x, .13, z, s, s, 1); o.rotation.x = -Math.PI / 2; const f = grp(S, x, .16, z); for (let i = 0; i < 7; i++) put(f, SPH, pink, Math.cos(i * .9) * .13, .07, Math.sin(i * .9) * .13, .1, .07, .1); put(f, SPH, mat('#ffd23f'), 0, .12, 0, .08); return [o, f]; }; pad(-2.6, -.3, .5); pad(2.7, .2, .55); pad(-2.5, 5, .5);
const glints = Array.from({ length: 26 }, (_, i) => { const a = rnd(i) * 6.283, d = Math.sqrt(rnd(i + 40)) * .88, o = put(S, new THREE.CapsuleGeometry(.03, .34, 4, 8), new THREE.MeshBasicMaterial({ color: '#d9f8ff', transparent: true }), Math.cos(a) * d * 4, .1, 2 + Math.sin(a) * d * 4.8, 1, 1, 1, false); o.rotation.z = Math.PI / 2; o.receiveShadow = false; return o; });
for (const [x, z, q] of [[-1.7, 7.35, '#ff7ab5'], [-.6, 7.6, '#ffffff'], [.7, 7.5, '#b58bff'], [1.8, 7.3, '#ff8a5c']]) flowers.push(flower(x, z, q));
const clouds = [[3.9, 9.4, -16, 1.15], [-4.6, 6.4, -15, .9], [.4, 13, -18, 1]].map(([x, y, z, s]) => { const o = grp(S, x, y, z), m = new THREE.MeshStandardMaterial({ color: '#fff', roughness: 1, emissive: '#dff4ff', emissiveIntensity: .5, fog: false }); for (const [a, b, r] of [[0, 0, 1], [-1, -.2, .7], [1.05, -.15, .75], [.45, .45, .7]]) put(o, SPH, m, a * s, b * s, 0, r * s, r * s, r * s * .7, false); return o; });
const sunny = grp(S, -3.1, 10.6, -15); { const m = new THREE.MeshBasicMaterial({ color: '#ffd93b', fog: false }), d = new THREE.MeshBasicMaterial({ color: '#7a4a12', fog: false }); put(sunny, SPH, m, 0, 0, 0, 1.15, 1.15, .4, false); for (const x of [-.38, .38]) put(sunny, SPH, d, x, .14, .42, .1, .15, .05, false); const s = put(sunny, new THREE.TorusGeometry(.36, .055, 10, 30, Math.PI), d, 0, -.08, .42, 1, 1, 1, false); s.rotation.z = Math.PI; } const rays = grp(sunny); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = put(rays, new THREE.CapsuleGeometry(.11, .34, 6, 12), new THREE.MeshBasicMaterial({ color: '#ffc21f', fog: false }), Math.cos(a) * 1.65, Math.sin(a) * 1.65, -.1, 1, 1, 1, false); r.rotation.z = a - Math.PI / 2; }
const bow = grp(S, 0, -.6, -13.5); ['#ff5d6c', '#ff9d3f', '#ffdf4a', '#5fd46b', '#43b4ff', '#a37bff'].forEach((q, i) => put(bow, new THREE.TorusGeometry(6.1 - i * .42, .23, 12, 90, Math.PI), new THREE.MeshBasicMaterial({ color: q, fog: false }), 0, 0, 0, 1, 1, .4, false));

// five ducklings
const COL = ['#ffd428', '#ff8dbb', '#58c3ff', '#7ddc5e', '#b594ff'], DEEP = ['#ff9d00', '#ee3f86', '#1583e0', '#2fa32d', '#7a4be0'];
const ducks = COL.map((q, i) => {
  const d = grp(S), all = grp(d), m = mat(q, .62), li = mat(new THREE.Color(q).lerp(new THREE.Color('#fff'), .6), .7);
  put(all, SPH, m, 0, .6, 0, .64, .56, .74); put(all, SPH, li, 0, .55, .2, .5, .44, .58); const tail = put(all, SPH, m, 0, .83, -.72, .2, .16, .3); tail.rotation.x = .7;
  const head = grp(all, 0, 1.12, .12); put(head, SPH, m, 0, .32, 0, .63, .59, .58); for (const [x, r] of [[-.09, .35], [.03, 0], [.13, -.4]]) put(head, SPH, m, x, .97, -.03, .055, .17, .055).rotation.z = r;
  const eyes = [-.235, .235].map(x => { const e = grp(head, x, .4, .5); put(e, SPH, white, 0, 0, 0, .165, .2, .085, false); put(e, SPH, black, -x * .1, -.01, .055, .118, .15, .05, false); put(e, SPH, new THREE.MeshBasicMaterial({ color: '#fff' }), .035, .06, .1, .042, .048, .02, false); put(e, SPH, new THREE.MeshBasicMaterial({ color: '#fff' }), -.045, -.055, .1, .02, .02, .012, false); return e; });
  for (const x of [-.42, .42]) put(head, SPH, pink, x, .17, .39, .115, .08, .06, false);
  const top = put(head, SPH, orange, 0, .2, .64, .215, .085, .2), low = grp(head, 0, .165, .5); put(low, SPH, mat('#f27a1c', .5), 0, 0, .12, .17, .055, .15); put(low, SPH, mat('#d8405f', .6), 0, .035, .1, .12, .03, .11, false);
  for (const x of [-1, 1]) put(head, SPH, orange, x * .2, .222, .6, .05, .05, .06, false);
  const wings = [-1, 1].map(s => { const w = grp(all, s * .55, .82, .02); put(w, SPH, m, s * .1, -.2, -.04, .13, .31, .36); return w; });
  const feet = [-.24, .24].map(x => { const f = grp(all, x, .06, .12); put(f, SPH, orange, 0, 0, .1, .17, .06, .24); return f; });
  if (i == 0) { const r = mat('#ff4d6d', .5), b = grp(head, .33, .86, .12); b.rotation.z = -.4; put(b, SPH, r, -.16, 0, 0, .16, .12, .08); put(b, SPH, r, .16, 0, 0, .16, .12, .08); put(b, SPH, mat('#ff7d95'), 0, 0, .04, .07); }
  if (i == 1) { const b = grp(head, -.36, .78, .3); for (let k = 0; k < 5; k++) put(b, SPH, white, Math.cos(k * 1.257) * .11, Math.sin(k * 1.257) * .11, 0, .085, .085, .05); put(b, SPH, mat('#ffd23f'), 0, 0, .05, .07); }
  if (i == 2) { const r = mat('#ff5a4f', .6); const h = put(head, new THREE.SphereGeometry(1, 36, 18, 0, 7, 0, 1.5), r, 0, .5, -.02, .6, .5, .57); h.rotation.x = -.12; put(head, SPH, r, 0, .63, .53, .36, .045, .24); put(head, SPH, white, 0, 1.01, -.08, .07); }
  if (i == 3) { const r = mat('#ff9330', .8); const s = put(all, new THREE.TorusGeometry(.46, .1, 14, 40), r, 0, 1.12, .08, 1, 1, .9); s.rotation.x = Math.PI / 2; put(all, SPH, r, .24, .88, .55, .1, .24, .07).rotation.z = .2; }
  if (i == 4) { const h = grp(head, .06, .85, 0); h.rotation.z = -.14; put(h, new THREE.ConeGeometry(.26, .55, 30), mat('#ffd23f', .6), 0, .25, 0); put(h, SPH, mat('#ff5a8a'), 0, .55, 0, .09); for (const [x, y] of [[-.08, .1], [.1, .18], [-.01, .33]]) put(h, SPH, mat('#ff5a8a'), x, y, .245 - y * .42, .04, .04, .03); }
  return { d, all, head, eyes, low, wings, feet };
});
const SPOT = [[0, .1], [-1.62, 1.05], [1.62, 1.05], [-.8, 3.45], [.82, 3.45]], DOCK = [0, .7, -2.35], L = i => 2 + 4 * i, LAND = i => L(i) + 4 * B;

// splashes: [time, x, z, size]
const splashes = []; for (let i = 0; i < 5; i++) { splashes.push([LAND(i), ...SPOT[i], 1.25]); for (const b of [5, 6]) for (let k = 0; k <= i; k++) splashes.push([L(i) + b * B, ...SPOT[k], .55]); } for (let b = 0; b < 4; b++) for (let k = 0; k < 5; k++) if ((b + k) % 2 == 0) splashes.push([22 + b * B, ...SPOT[k], .7]); for (let k = 0; k < 5; k++) splashes.push([29, ...SPOT[k], .9]);
const ND = 900, dropM = mat('#d8f6ff', .1, { emissive: '#7fdcff', emissiveIntensity: .35 }), drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9), dropM, ND); drops.frustumCulled = false; S.add(drops);
const rings = Array.from({ length: 24 }, () => { const o = put(S, new THREE.TorusGeometry(1, .035, 8, 60), new THREE.MeshBasicMaterial({ color: '#e6fbff', transparent: true }), 0, .1, 0, 1, 1, 1, false); o.rotation.x = Math.PI / 2; o.receiveShadow = false; return o; });
const NC = 90, conf = new THREE.InstancedMesh(new THREE.BoxGeometry(.13, .13, .02), new THREE.MeshStandardMaterial({ roughness: .6 }), NC); conf.frustumCulled = false; for (let i = 0; i < NC; i++) conf.setColorAt(i, new THREE.Color(['#ff5d6c', '#ffdf4a', '#5fd46b', '#43b4ff', '#a37bff', '#ff9d3f'][i % 6])); S.add(conf);
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), V2 = new THREE.Vector3(), EU = new THREE.Euler();
const mouth = t => clamp((window.MOUTH[Math.floor(t * 24)] || 0) * 1.5);

function pose(i, t) {
  const o = ducks[i], u = (t - L(i)) / B, beat = t / B, hop = Math.abs(Math.sin(Math.PI * beat)); let x, y, z, sq = 0, flap = .15 + .15 * hop, ry = 0, rx = 0, onDock = u < 4;
  o.d.visible = i == 0 || u > -2.2;
  if (u < 3) { const k = i == 0 ? 1 : ease((u + 2) / 1.8); x = mix(2.9, DOCK[0], k); z = DOCK[2]; y = DOCK[1] + (k < 1 ? Math.abs(Math.sin(k * Math.PI * 3)) * .2 : hop * .13); ry = k < 1 ? -1.1 * (1 - ease((k - .7) / .3)) : 0; sq = k < 1 ? 0 : .07 * (1 - hop) - .02; if (u > 2.4) sq = .2 * ease((u - 2.4) / .4); if (i == 0 && t < 2) flap = .5 + .9 * Math.abs(Math.sin(t * 9)); }
  else if (u < 4) { const k = u - 3; x = mix(DOCK[0], SPOT[i][0], k); z = mix(DOCK[2], SPOT[i][1], k); y = mix(DOCK[1], -.22, k) + Math.sin(k * Math.PI) * 1.15; flap = 1.5 + .4 * Math.sin(k * 25); sq = -.12; rx = mix(-.15, .2, k); }
  else { [x, z] = SPOT[i]; const a = (u - 4) * B; y = -.22 - .38 * Math.exp(-a * 5) * Math.cos(a * 11) + .045 * Math.sin(t * 2.6 + i * 1.7) + .11 * hop; ry = .16 * Math.sin(Math.PI * beat / 2 + i * .8); flap = .25 + .75 * hop; sq = .06 * (1 - hop); if (t > 22) { y += .1 * hop; for (const s of [24, 25]) { const k = ease((t - s - .02 * i) / .75); if (t >= s && k < 1) { ry += k * Math.PI * 2; y += Math.sin(k * Math.PI) * .45; flap = 1.5; } } } if (t > 29) flap = 1.3 + .3 * Math.sin(t * 14); }
  o.d.position.set(x, y, z); o.d.rotation.set(rx, ry, onDock && u > -2 ? .05 * Math.sin(Math.PI * beat) : .04 * Math.sin(t * 2 + i)); o.all.scale.set(1 + sq * .6, 1 - sq, 1 + sq * .6);
  o.wings[0].rotation.z = -flap; o.wings[1].rotation.z = flap; o.head.rotation.set(-.05 + .05 * Math.sin(Math.PI * beat), 0, .1 * Math.sin(Math.PI * beat / 2 + i * .5));
  const sings = i == 0 && t < 2 || (t > 22 ? true : i == clamp(Math.floor((t - 2) / 4), 0, 4)) || u > 4; o.low.rotation.x = .1 + (sings ? .75 * Math.max(mouth(t), t < .3 ? .75 : 0) : 0);
  const bl = (t * .37 + i * .29) % 1, lid = t > .2 && bl < .045 ? .12 : 1; o.eyes.forEach(e => e.scale.y = lid); o.feet.forEach((f, k) => { f.visible = u < 4.05; f.position.y = .06 + (u < 0 && i ? .1 * Math.max(0, Math.sin(beat * 6 + k * Math.PI)) : 0); });
}
function camera(t) {
  const v = clamp(Math.floor((t - 2) / 4), 0, 4), u = (t - L(v)) / B, near = v == 0 && u < 5 ? [0, 2.1, 4.35, 0, 2.42, -2.35] : [0, 4.3, 5.4, 0, 2.3, -2.35], far = [0, 6.6, 13.6, 0, 2.05, .6]; let k;
  k = t < 2 ? 0 : ease((u - 2.3) / 1.7) - (v < 4 && t < 22 ? ease((u - 6.4) / 1.6) : 0); const p = near.map((a, i) => mix(a, far[i], k)); p[1] += Math.sin(k * Math.PI) * .7;
  if (t > 22) { const s = ease((t - 22) / 1.5), a = .16 * Math.sin((t - 22) * .8) * s; p[2] -= .9 * s; p[0] = Math.sin(a) * 9; p[1] -= .9 * s; }
  cam.position.set(p[0], p[1], p[2]); cam.lookAt(p[3], p[4], p[5]);
}
// words and numbers on top
const txt = (s, x, y, size, fill, edge, sc = 1, rot = 0, lw = .2) => { if (sc <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.font = `700 ${size}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * lw; g.strokeStyle = edge; g.strokeText(s, 0, size * .06); g.strokeText(s, 0, 0); g.fillStyle = fill; g.fillText(s, 0, 0); g.restore(); };
function line(words, y, size, edge, t) { g.font = `700 ${size}px Fredoka`; const gap = size * .28, ws = words.map(w => g.measureText(w[0]).width), tot = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1); let x = W / 2 - tot / 2; words.forEach((w, i) => { const on = t >= w[1] && t < w[2], k = on ? 1 + .14 * Math.sin(clamp((t - w[1]) / .3) * Math.PI) : 1; txt(w[0], x + ws[i] / 2, y - (k - 1) * 90, size, on ? '#ffe03a' : '#ffffff', edge, k); x += ws[i] + gap; }); }
const over = t => {
  if (t < 1.85) { const o = t < 1.55 ? 1 : 1 - ease((t - 1.55) / .3); txt('SPLASH!', W / 2, 330, 235, '#ffffff', '#1583e0', o * (1 + .02 * Math.sin(t * 8)), -.04); for (let i = 0; i < 5; i++) txt(i + 1, W / 2 + (i - 2) * 165, 555 + (i % 2 ? 14 : -8), 165, COL[i], '#ffffff', o * (1 + .1 * Math.max(0, Math.sin(t * 7 - i))), 0, .16); return; }
  const lines = [...new Set(WORDS.map(w => w[3]))], st = lines.filter(s => t >= s - .12).pop(); if (st === undefined) return; const ws = WORDS.filter(w => w[3] == st), v = (st - 2) / 4, end = st == 26 ? 30.7 : st + 3.88, o = clamp((t - st + .12) / .12) * clamp((end - t) / .12); if (o <= 0) return; g.globalAlpha = o;
  if (v < 5) { txt(v + 1, W / 2, 300, 330, v == 2 ? '#2f94f5' : COL[v], '#ffffff', pop(t - st + .06) * (1 + .05 * Math.max(0, Math.sin(t * 2 * Math.PI))), .05 * Math.sin(t * 3), .13); line(ws.slice(0, 4), 545, 104, DEEP[v], t); if (t > st + 1.9) line(ws.slice(4).map((w, i) => [w[0] + (i == 2 ? '!' : ''), w[1], w[2]]), 672, 108, DEEP[v], t); }
  else { const cap = (a, end) => a.map((w, i) => [w[0][0].toUpperCase() == w[0][0] || i || st != 22 ? w[0] + (i == a.length - 1 ? end : '') : w[0], w[1], w[2]]), e = st == 22 ? '#1583e0' : '#ee3f86'; if (st == 22) { line(cap(ws.slice(0, 4), ''), 330, 86, e, t); line(cap(ws.slice(4), '!'), 480, 128, '#ee3f86', t); } else { line(cap(ws.slice(0, 4), ''), 330, 98, e, t); line(cap(ws.slice(4), '!'), 480, 142, '#1583e0', t); } }
  g.globalAlpha = 1;
  if (t > 26 && t < 30.7) [0, 1, 2, 3, 4].forEach(i => { const k = [0, 1, 2, 3, 4][i], s = 26 + k * .4; if (t < s) return; ducks[i].d.updateWorldMatrix(true, false); V.set(0, 2.35, 0).applyMatrix4(ducks[i].d.matrixWorld).project(cam); txt(i + 1, (V.x + 1) * W / 2, (1 - V.y) * H / 2, 135, COL[i], '#ffffff', pop(t - s) * clamp((30.7 - t) / .15), 0, .17); });
};
window.render = t => {
  const p = pondG.attributes.position; for (let i = 0; i < p.count; i++) { const x = pondP[i * 3] * 4, y = pondP[i * 3 + 1] * 4.8; p.array[i * 3 + 2] = (.03 * Math.sin(x * 2.1 + t * 2.2) + .025 * Math.sin(y * 2.7 - t * 1.8 + x)) * clamp((1 - Math.hypot(pondP[i * 3], pondP[i * 3 + 1])) * 5); } p.needsUpdate = true; pondG.computeVertexNormals();
  for (let i = 0; i < 5; i++) pose(i, t); camera(t); glints.forEach((o, i) => { o.material.opacity = .75 * Math.max(0, Math.sin(t * 1.5 + i * 2.1)); o.scale.y = .5 + .6 * Math.abs(Math.sin(t * .8 + i)); }); trees.forEach((o, i) => o.rotation.z = .025 * Math.sin(t * Math.PI + i)); flowers.forEach((o, i) => o.rotation.z = .14 * Math.sin(t * Math.PI + i)); rays.rotation.z = t * .25; sunny.rotation.z = .08 * Math.sin(t * Math.PI);
  const rb = pop((t - 22) / 1.6); bow.visible = rb > 0; bow.scale.setScalar(Math.max(.001, rb));
  let n = 0, r = 0; for (const [s, x, z, k] of splashes) { const a = t - s; if (a < 0 || a > 1.3) continue; const cnt = Math.round(46 * k); for (let i = 0; i < cnt && a < 1; i++) { const q = rnd(i + s * 13 + x * 7) * 6.283, sp = (.5 + rnd(i * 3 + 1 + s) * 1.25) * Math.sqrt(k), vy = (2.3 + rnd(i * 5 + 2 + s) * 2.9) * Math.sqrt(k), y = vy * a - 5.4 * a * a; if (y < 0 || n >= ND) continue; const d = (.035 + rnd(i * 7 + 3) * .06) * (.7 + .4 * k); M4.compose(V.set(x + Math.cos(q) * (.45 + sp * a), .05 + y, z + Math.sin(q) * (.45 + sp * a)), Q.identity(), V2.set(d, d * 1.25, d)); drops.setMatrixAt(n++, M4); }
    if (r < rings.length) { const o = rings[r++]; o.visible = true; o.position.set(x, .11, z); const w = .5 + a * 1.3 * Math.sqrt(k); o.scale.set(w, w, 1); o.material.opacity = clamp(1 - a / 1.3) * .8; } }
  drops.count = n; drops.instanceMatrix.needsUpdate = true; for (; r < rings.length; r++) rings[r].visible = false;
  conf.visible = t > 24; if (t > 24) { for (let i = 0; i < NC; i++) { const a = t - 24 - rnd(i) * 1.6, y = 7.5 - a * (1.1 + rnd(i + 50) * .7), k = a > 0 && y > .1 ? 1 : 0; EU.set(a * 3 + i, a * 2 + i, i); M4.compose(V.set((rnd(i + 9) - .5) * 6.5 + .25 * Math.sin(a * 2 + i), y, rnd(i + 31) * 5 - 1.5), Q.setFromEuler(EU), V2.setScalar(k)); conf.setMatrixAt(i, M4); } conf.instanceMatrix.needsUpdate = true; }
  R.render(S, cam); g.drawImage(R.domElement, 0, 0); over(t);
};
await document.fonts.load('700 100px Fredoka'); render(0); window._ok();
