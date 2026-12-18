/* House of the Ninth Bell — real-time 3D arena (?3d=1), v2.
   Bigger stage (radius 9.5 ring balcony, camera pulled back so skills
   have room to fly), lathe-turned robes, layered armour, faces with
   features, brocade canvas textures, gold rim light — dark-gold
   illustration palette. Card logic/UI stay in index.html; this layer
   only renders and exposes window.__fx3d for combat beats. */
import * as THREE from './vendor/three.module.js';

const arena = document.getElementById('arena');
const canvas = document.createElement('canvas');
canvas.id = 'scene3d';
arena.prepend(canvas);
document.body.classList.add('mode-3d');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.22;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x14102e);
scene.fog = new THREE.Fog(0x14102e, 22, 46);
const camera = new THREE.PerspectiveCamera(44, 2, 0.1, 90);
const CAM = new THREE.Vector3(0, 7.4, 16.8);
const LOOK = new THREE.Vector3(0.1, 2.5, -1.4);
camera.position.copy(CAM);
camera.lookAt(LOOK);

const M = (c, r = 0.85, m = 0.05, e = 0) => new THREE.MeshStandardMaterial({
  color: c, roughness: r, metalness: m,
  emissive: e ? c : 0x000000, emissiveIntensity: e });
const GOLD = M(0xe8c268, 0.3, 0.88), DARKGOLD = M(0x9a742f, 0.42, 0.75);
const BRIGHTGOLD = M(0xf6d98a, 0.22, 0.9, 0.18);
const STONE = M(0x50466e, 0.95), STONE2 = M(0x3a3158, 0.95), STONE3 = M(0x2c2447, 0.97);
const INDIGO = M(0x2b2a6e, 0.8), PURPLE = M(0x3d2560, 0.85);
const BONE = M(0xe9e2d0, 0.5), BONE2 = M(0xd8cdb2, 0.58), DARK = M(0x120c22, 0.45);
const SKIN = M(0xeab98c, 0.62);
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene) {
  const o = new THREE.Mesh(geo, mat);
  o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true;
  parent.add(o); return o;
}
const cyl = (rt, rb, h, s = 20) => new THREE.CylinderGeometry(rt, rb, h, s);
const sph = (r, s = 22) => new THREE.SphereGeometry(r, s, Math.max(12, s * 0.72));
const cone = (r, h, s = 20) => new THREE.ConeGeometry(r, h, s);
const box = (a, b, c) => new THREE.BoxGeometry(a, b, c);
const tor = (r, t, s = 40, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, 10, s, arc);
const lathe = (pts, s = 30) =>
  new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), s);

/* brocade: deep base, gold diamond lattice, bell motifs, hem band */
function brocade(base, trim, motif) {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, base); grad.addColorStop(1, motif);
  g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = trim; g.globalAlpha = 0.34; g.lineWidth = 2;
  for (let i = -8; i < 16; i++) {
    g.beginPath(); g.moveTo(i * 64, 512); g.lineTo(i * 64 + 256, 0); g.stroke();
    g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 256, 512); g.stroke();
  }
  g.globalAlpha = 0.9; g.fillStyle = trim;
  for (let y = 40; y < 512; y += 86) for (let x = 40; x < 512; x += 86) {
    g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();               /* bell dot */
    g.fillRect(x - 1.5, y - 16, 3, 10);
    g.beginPath(); g.arc(x + 43, y + 43, 4, 0, 7); g.fill();
  }
  g.globalAlpha = 1; g.fillRect(0, 478, 512, 10); g.fillRect(0, 496, 512, 16);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 1.6);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const robeMat = (base, trim, motif) => new THREE.MeshStandardMaterial({
  map: brocade(base, trim, motif), roughness: 0.82, metalness: 0.04 });

/* ---- lights: moon key, candle warmth, gold rim, boss aura ---- */
scene.add(new THREE.HemisphereLight(0x93a7ff, 0x2a1e3e, 0.85));
const moonLight = new THREE.DirectionalLight(0xcdd8ff, 2.5);
moonLight.position.set(-11, 15, 6); moonLight.castShadow = true;
moonLight.shadow.mapSize.set(2048, 2048);
Object.assign(moonLight.shadow.camera,
  { left: -14, right: 14, top: 14, bottom: -14, far: 45 });
moonLight.shadow.bias = -0.0004;
scene.add(moonLight);
const candleLight = new THREE.PointLight(0xffb45e, 42, 20, 1.8);
candleLight.position.set(-5.5, 3.2, 4.6); scene.add(candleLight);
const rim = new THREE.PointLight(0xe8c268, 60, 26, 1.8);
rim.position.set(7, 8, -6); scene.add(rim);
const fill = new THREE.PointLight(0x7a86e8, 20, 30, 1.9);
fill.position.set(0, 6, 13); scene.add(fill);

/* ---- painted backdrop far behind the set ---- */
new THREE.TextureLoader().load('art/bg.jpg', t => {
  t.colorSpace = THREE.SRGBColorSpace;
  const p = new THREE.Mesh(new THREE.PlaneGeometry(74, 38),
    new THREE.MeshBasicMaterial({ map: t, fog: false }));
  p.position.set(0, 8, -21); scene.add(p);
});

/* ---- stars + moon ---- */
{
  const n = 700, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 56;
    pos[i * 3 + 1] = 5 + Math.random() * 17;
    pos[i * 3 + 2] = -12 - Math.random() * 8;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({
    color: 0xfff3d6, size: 0.09, transparent: true, opacity: 0.9 })));
  const moon = mesh(sph(1.6, 32), new THREE.MeshBasicMaterial({ color: 0xf6ead0 }),
    -8.2, 10.6, -13);
  moon.castShadow = false;
  const halo = mesh(sph(2.2, 32), new THREE.MeshBasicMaterial({
    color: 0xe8c268, transparent: true, opacity: 0.13 }), -8.2, 10.6, -13.3);
  halo.castShadow = false;
}

/* ---- ring balcony arena, radius 9.5: room for skills to fly ---- */
const BOSS_X = 2.7, BOSS_Z = -2.3;
{
  mesh(cyl(9.5, 10.4, 0.8, 56), STONE3, 0, -0.42, 0);
  mesh(cyl(8.9, 9.2, 0.22, 56), STONE, 0, 0.08, 0);
  mesh(cyl(7.6, 7.8, 0.1, 56), STONE2, 0, 0.2, 0);
  for (const [r, tube] of [[8.35, 0.07], [6.3, 0.055], [4.0, 0.05], [1.9, 0.045]]) {
    const ring = mesh(tor(r, tube, 96), DARKGOLD, 0, 0.27, 0);
    ring.rotation.x = Math.PI / 2;
  }
  for (let i = 0; i < 40; i++) {           /* radial stone tiles */
    const a = i / 40 * Math.PI * 2;
    const t = mesh(box(1.0, 0.09, 1.7), i % 2 ? STONE : STONE2,
      Math.cos(a) * 7.25, 0.24, Math.sin(a) * 7.25);
    t.rotation.y = -a + Math.PI / 2;
  }
  for (let i = 0; i < 12; i++) {           /* rune stones on inner ring */
    const a = i / 12 * Math.PI * 2;
    const r = mesh(box(0.34, 0.12, 0.5), i % 2 ? BRIGHTGOLD : DARKGOLD,
      Math.cos(a) * 4.0, 0.3, Math.sin(a) * 4.0);
    r.rotation.y = -a;
  }
  for (let i = 0; i < 34; i++) {           /* railing posts, back arc */
    const a = Math.PI * (0.06 + i / 33 * 0.88);
    const x = Math.cos(a) * 9.05, z = -Math.sin(a) * 9.05;
    mesh(cyl(0.06, 0.085, 1.5, 8), DARKGOLD, x, 0.95, z);
    mesh(sph(0.13, 12), GOLD, x, 1.78, z);
    mesh(cone(0.11, 0.3, 8), GOLD, x, 2.0, z);
  }
  const rail = mesh(tor(9.05, 0.065, 96, Math.PI), GOLD, 0, 1.68, 0);
  rail.rotation.x = Math.PI / 2;
  const rail2 = mesh(tor(9.05, 0.04, 96, Math.PI), DARKGOLD, 0, 1.05, 0);
  rail2.rotation.x = Math.PI / 2;
  /* boss dais: three broad steps */
  mesh(cyl(2.9, 3.3, 0.5, 44), STONE3, BOSS_X, 0.25, BOSS_Z);
  mesh(cyl(2.35, 2.65, 0.45, 44), STONE2, BOSS_X, 0.68, BOSS_Z);
  mesh(cyl(1.85, 2.1, 0.42, 44), STONE, BOSS_X, 1.08, BOSS_Z);
  for (const [r, y] of [[2.92, 0.52], [2.37, 0.92], [1.87, 1.3]]) {
    const ring = mesh(tor(r, 0.06, 64), GOLD, BOSS_X, y, BOSS_Z);
    ring.rotation.x = Math.PI / 2;
  }
  /* player plinth */
  mesh(cyl(1.5, 1.75, 0.34, 36), STONE2, -4.7, 0.17, 3.3);
  const pr = mesh(tor(1.51, 0.05, 48), GOLD, -4.7, 0.36, 3.3);
  pr.rotation.x = Math.PI / 2;
}

/* candle stands around the ring */
const flames = [];
for (const [x, z, h] of [[-7.2, 2.6, 1.6], [-6.4, -4.2, 2.1], [7.6, 2.2, 1.8],
                          [8.2, -3.4, 1.4], [-2.8, -7.2, 1.9], [1.2, 7.6, 1.1],
                          [-8.3, -0.6, 1.25], [5.8, -6.6, 1.6]]) {
  mesh(cyl(0.3, 0.42, 0.18, 12), DARKGOLD, x, 0.3, z);
  mesh(cyl(0.07, 0.1, h, 10), DARKGOLD, x, 0.35 + h / 2, z);
  mesh(cyl(0.2, 0.13, 0.16, 12), GOLD, x, 0.42 + h, z);
  mesh(cyl(0.13, 0.13, 0.42, 10), M(0xf2e4bc, 0.6), x, 0.68 + h, z);
  const f = mesh(cone(0.12, 0.48, 10),
    new THREE.MeshBasicMaterial({ color: 0xffc46b }), x, 1.12 + h, z);
  f.castShadow = false; flames.push(f);
  const glow = mesh(sph(0.34, 14), new THREE.MeshBasicMaterial({
    color: 0xffb45e, transparent: true, opacity: 0.16 }), x, 1.1 + h, z);
  glow.castShadow = false;
}

/* ---- bell tower + hanging bell, back right ---- */
const bigBell = new THREE.Group();
{
  const tower = new THREE.Group(); tower.position.set(11.5, 0, -12.5); scene.add(tower);
  mesh(cyl(2.3, 2.9, 13, 8), STONE2, 0, 6.5, 0, tower);
  mesh(cyl(2.55, 2.55, 0.5, 8), STONE3, 0, 10.4, 0, tower);
  mesh(cone(3.2, 3.9, 8), PURPLE, 0, 15.2, 0, tower);
  mesh(sph(0.32, 14), GOLD, 0, 17.4, 0, tower);
  mesh(cone(0.16, 0.9, 8), GOLD, 0, 17.95, 0, tower);
  for (let i = 0; i < 6; i++) {
    const a = i * 1.35 + 0.5;
    const win = mesh(box(0.6, 1.4, 0.1),
      new THREE.MeshBasicMaterial({ color: 0xffd97a }),
      Math.sin(a) * 2.42, 3 + i * 1.55, Math.cos(a) * 2.42, tower);
    win.rotation.y = a;
  }
  mesh(box(5.6, 0.4, 0.5), STONE3, -3.4, 11.6, 1.2, tower);
  mesh(box(0.34, 2.2, 0.34), STONE3, -5.9, 10.6, 1.2, tower);
  bigBell.position.set(5.6, 9.8, -11); scene.add(bigBell);
  mesh(cyl(0.05, 0.05, 2.2, 6), DARKGOLD, 0, 1.4, 0, bigBell);
  mesh(lathe([[0.16, 0.95], [0.55, 0.78], [0.68, 0.25], [0.95, -0.55],
              [1.05, -0.78], [0.98, -0.88]], 34),
    M(0xd9ae4e, 0.26, 0.92), 0, 0, 0, bigBell);
  const band = mesh(tor(0.99, 0.07, 40), DARKGOLD, 0, -0.72, 0, bigBell);
  band.rotation.x = Math.PI / 2;
  mesh(sph(0.22, 14), DARKGOLD, 0, -1.05, 0, bigBell);
  /* second smaller tower, back left, for depth */
  const t2 = new THREE.Group(); t2.position.set(-11.8, 0, -11); scene.add(t2);
  mesh(cyl(1.6, 2.1, 9, 8), STONE3, 0, 4.5, 0, t2);
  mesh(cone(2.3, 3, 8), M(0x2e1c4e, 0.85), 0, 10.5, 0, t2);
  mesh(sph(0.24, 12), GOLD, 0, 12.2, 0, t2);
  for (let i = 0; i < 4; i++) {
    const a = i * 1.7 + 0.9;
    const win = mesh(box(0.45, 1.05, 0.1),
      new THREE.MeshBasicMaterial({ color: 0xffd97a }),
      Math.sin(a) * 1.72, 2.6 + i * 1.7, Math.cos(a) * 1.72, t2);
    win.rotation.y = a;
  }
}

/* ---- player: the Bell-Ringer, small, foreground left ---- */
const player = new THREE.Group();
player.position.set(-4.7, 0.34, 3.3); player.scale.setScalar(1.58);
player.rotation.y = 0.72; scene.add(player);
let playerArm, lanternLight;
{
  const robe = robeMat('#2b2a6e', '#e8c268', '#1c1b4a');
  /* lathe robe: flared hem, waist, chest — not a cone */
  mesh(lathe([[0.02, 0], [0.58, 0.02], [0.55, 0.16], [0.42, 0.55],
              [0.34, 0.95], [0.36, 1.22], [0.4, 1.45], [0.3, 1.62],
              [0.16, 1.7]], 30), robe, 0, 0, 0, player);
  const hem = mesh(tor(0.56, 0.05, 36), GOLD, 0, 0.09, 0, player);
  hem.rotation.x = Math.PI / 2;
  const belt = mesh(tor(0.355, 0.055, 32), DARKGOLD, 0, 1.06, 0, player);
  belt.rotation.x = Math.PI / 2;
  mesh(box(0.16, 0.16, 0.07), BRIGHTGOLD, 0, 1.06, 0.36, player);   /* buckle */
  mesh(sph(0.055, 10), M(0x7a1f2e, 0.3, 0.2, 0.25), 0, 1.06, 0.41, player);
  /* sash across chest */
  const sash = mesh(box(0.17, 0.78, 0.05), M(0x7a1f2e, 0.75), 0.02, 1.34, 0.33, player);
  sash.rotation.z = 0.62;
  /* shoulder pads, layered */
  for (const s of [-1, 1]) {
    const pad = mesh(sph(0.2, 18), DARKGOLD, s * 0.38, 1.58, 0, player);
    pad.scale.set(1, 0.72, 1);
    const pad2 = mesh(sph(0.15, 16), GOLD, s * 0.4, 1.66, 0, player);
    pad2.scale.set(1, 0.6, 1);
    mesh(cone(0.06, 0.2, 8), GOLD, s * 0.42, 1.82, 0, player);
  }
  /* head with a face: eyes, brows, nose, cheeks, hair fringe */
  mesh(sph(0.27, 28), SKIN, 0, 1.94, 0, player);
  mesh(sph(0.09, 12), SKIN, 0, 1.82, 0.2, player).scale.set(1.25, 0.8, 0.9);
  for (const s of [-1, 1]) {
    mesh(sph(0.055, 12), M(0xffffff, 0.35), s * 0.1, 1.98, 0.235, player);
    mesh(sph(0.03, 10), M(0x2a1e3e, 0.3), s * 0.1, 1.98, 0.28, player);
    mesh(sph(0.012, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }),
      s * 0.088, 2.0, 0.305, player).castShadow = false;
    const brow = mesh(box(0.11, 0.028, 0.03), M(0x3a2a1c, 0.8), s * 0.1, 2.08, 0.25, player);
    brow.rotation.z = s * -0.18;
    mesh(sph(0.05, 10), M(0xe89a7a, 0.7), s * 0.16, 1.86, 0.2, player)
      .scale.set(1, 0.7, 0.5);                                        /* cheek */
    mesh(sph(0.055, 10), SKIN, s * 0.27, 1.94, 0, player);            /* ear */
  }
  mesh(cone(0.045, 0.11, 10), SKIN, 0, 1.92, 0.28, player).rotation.x = 1.25;
  const mouth = mesh(tor(0.05, 0.014, 16, Math.PI), M(0x8a4a3a, 0.7), 0, 1.8, 0.26, player);
  mouth.rotation.z = Math.PI; mouth.rotation.x = -0.25;
  /* hair fringe under hood */
  for (let i = -2; i <= 2; i++)
    mesh(cone(0.055, 0.17, 8), M(0x3a2a1c, 0.85), i * 0.09, 2.14, 0.2, player)
      .rotation.x = 0.35;
  /* hood: lathe shell + floppy point + gold rim */
  mesh(lathe([[0.34, 0], [0.36, 0.18], [0.3, 0.42], [0.16, 0.62], [0.03, 0.78]], 26),
    robe, 0, 1.86, -0.07, player);
  const flop = mesh(cone(0.13, 0.5, 12), INDIGO, 0, 2.62, -0.28, player);
  flop.rotation.x = 0.85;
  mesh(sph(0.07, 12), GOLD, 0, 2.5, -0.52, player);                  /* hood bell */
  const hoodRim = mesh(tor(0.3, 0.04, 28), GOLD, 0, 1.98, 0.1, player);
  hoodRim.rotation.x = 0.42;
  /* scarf */
  const scarf = mesh(tor(0.24, 0.09, 26), M(0x7a1f2e, 0.8), 0, 1.72, 0.02, player);
  scarf.rotation.x = Math.PI / 2 - 0.18;
  const tail = mesh(box(0.16, 0.5, 0.045), M(0x7a1f2e, 0.8), 0.2, 1.42, -0.3, player);
  tail.rotation.x = 0.3; tail.rotation.z = -0.15;
  /* right arm: sleeve flare, hand, bell staff */
  playerArm = new THREE.Group(); playerArm.position.set(0.34, 1.56, 0.05); player.add(playerArm);
  const sleeve = mesh(lathe([[0.1, 0], [0.13, -0.3], [0.2, -0.55], [0.23, -0.68]], 16),
    robe, 0.14, -0.05, 0.1, playerArm);
  sleeve.rotation.z = -0.55; sleeve.rotation.x = -0.4;
  mesh(sph(0.085, 14), SKIN, 0.3, -0.42, 0.34, playerArm);           /* hand */
  for (let i = 0; i < 3; i++)
    mesh(cyl(0.02, 0.023, 0.11, 6), SKIN, 0.44, -0.46, 0.28 + i * 0.055, playerArm)
      .rotation.z = 1.1;
  const staff = mesh(cyl(0.038, 0.045, 2.3, 10), DARKGOLD, 0.3, 0.42, 0.36, playerArm);
  staff.rotation.x = 0.14;
  mesh(lathe([[0.05, 0.34], [0.17, 0.26], [0.2, 0.02], [0.27, -0.2], [0.29, -0.3]], 22),
    BRIGHTGOLD, 0.3, 1.72, 0.2, playerArm);                          /* staff bell */
  mesh(sph(0.085, 12), DARKGOLD, 0.3, 1.36, 0.23, playerArm);
  const staffRing = mesh(tor(0.13, 0.028, 20), GOLD, 0.3, 2.14, 0.14, playerArm);
  mesh(sph(0.05, 10), M(0x7a1f2e, 0.3, 0.2, 0.3), 0.3, 2.14, 0.14, playerArm);
  /* left arm + caged lantern */
  const sleeveL = mesh(lathe([[0.1, 0], [0.13, -0.28], [0.19, -0.5], [0.22, -0.62]], 16),
    robe, -0.44, 1.52, 0.14, player);
  sleeveL.rotation.z = 0.6; sleeveL.rotation.x = -0.42;
  mesh(sph(0.08, 14), SKIN, -0.68, 1.08, 0.4, player);
  const lant = new THREE.Group(); lant.position.set(-0.72, 0.72, 0.48); player.add(lant);
  mesh(cyl(0.02, 0.02, 0.3, 6), DARKGOLD, 0, 0.42, 0, lant);
  mesh(cone(0.24, 0.2, 4), DARKGOLD, 0, 0.3, 0, lant).rotation.y = Math.PI / 4;
  mesh(box(0.24, 0.34, 0.24), new THREE.MeshBasicMaterial({ color: 0xffd97a }), 0, 0, 0, lant);
  for (const [x, z] of [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]])
    mesh(cyl(0.018, 0.018, 0.4, 6), DARKGOLD, x, 0, z, lant);
  mesh(box(0.34, 0.05, 0.34), DARKGOLD, 0, -0.22, 0, lant);
  lanternLight = new THREE.PointLight(0xffc46b, 13, 8, 1.8);
  lanternLight.position.set(-0.72, 0.85, 0.6); player.add(lanternLight);
  /* key bells on belt + boots */
  for (let i = 0; i < 4; i++) {
    mesh(cyl(0.015, 0.015, 0.16, 6), DARKGOLD, 0.32 - i * 0.14, 0.96, 0.3, player);
    mesh(lathe([[0.02, 0.09], [0.06, 0.04], [0.075, -0.05]], 12), GOLD,
      0.32 - i * 0.14, 0.84 - (i % 2) * 0.05, 0.31, player);
  }
  for (const s of [-1, 1]) {
    const boot = mesh(box(0.17, 0.12, 0.34), M(0x3a2a1c, 0.75), s * 0.2, 0.05, 0.42, player);
    boot.rotation.y = s * 0.15;
    mesh(cone(0.07, 0.18, 8), M(0x3a2a1c, 0.75), s * 0.23, 0.07, 0.62, player)
      .rotation.x = Math.PI / 2 - 0.35;
  }
}

/* ---- boss: oversized Warden on the dais, ~2.2x player height ---- */
const boss = new THREE.Group();
boss.position.set(BOSS_X, 1.29, BOSS_Z); boss.scale.setScalar(0.92);
boss.rotation.y = -0.32; scene.add(boss);
const bossParts = {};
{
  bossParts.robe = mesh(lathe([[0.03, 0], [1.42, 0.03], [1.36, 0.3], [1.05, 1.1],
    [0.82, 2.0], [0.84, 2.7], [0.95, 3.25], [0.72, 3.72], [0.4, 3.9]], 36),
    robeMat('#2e1c4e', '#e8c268', '#1a1032'), 0, 0, 0, boss);
  const hem = mesh(tor(1.38, 0.085, 48), GOLD, 0, 0.16, 0, boss);
  hem.rotation.x = Math.PI / 2;
  /* cape behind shoulders */
  const cape = mesh(new THREE.CylinderGeometry(0.85, 1.75, 3.6, 26, 1, true,
    Math.PI * 0.65, Math.PI * 0.95),
    new THREE.MeshStandardMaterial({ color: 0x241640, roughness: 0.9,
      side: THREE.DoubleSide }), 0, 2.1, -0.12, boss);
  cape.castShadow = true;
  bossParts.torso = mesh(lathe([[0.62, 0], [0.8, 0.35], [0.86, 0.8],
    [0.72, 1.2], [0.42, 1.42]], 30), robeMat('#3d2560', '#e8c268', '#241640'),
    0, 2.62, 0, boss);
  /* chest armour plate + gem */
  const plate = mesh(sph(0.62, 24), DARKGOLD, 0, 3.42, 0.34, boss);
  plate.scale.set(1.05, 1.15, 0.55);
  const plate2 = mesh(sph(0.46, 22), GOLD, 0, 3.5, 0.52, boss);
  plate2.scale.set(1, 1.1, 0.45);
  mesh(sph(0.14, 14), M(0x7a1f2e, 0.25, 0.2, 0.4), 0, 3.55, 0.78, boss);
  for (let i = 0; i < 3; i++) {                    /* rib arcs under plate */
    const rib = mesh(tor(0.68 - i * 0.07, 0.04, 30, Math.PI * 0.85), BONE2,
      0, 3.05 - i * 0.24, 0.18, boss);
    rib.rotation.x = Math.PI / 2 + 0.35; rib.rotation.z = Math.PI * 0.08;
  }
  const belt = mesh(tor(0.8, 0.09, 36), DARKGOLD, 0, 2.68, 0, boss);
  belt.rotation.x = Math.PI / 2;
  mesh(box(0.3, 0.3, 0.12), BRIGHTGOLD, 0, 2.68, 0.8, boss);
  /* pauldrons: three stacked shells + spikes; segmented arms; bone fingers */
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const sh = mesh(sph(0.46 - i * 0.09, 20), i % 2 ? GOLD : DARKGOLD,
        s * (0.92 + i * 0.07), 3.95 - i * 0.24, 0, boss);
      sh.scale.set(1, 0.62, 1);
    }
    for (let i = 0; i < 3; i++)
      mesh(cone(0.075, 0.42, 8), GOLD, s * (0.8 + i * 0.22), 4.32, -0.18 + i * 0.18, boss)
        .rotation.z = s * -0.3;
    const upper = mesh(cyl(0.21, 0.17, 1.05, 14), PURPLE, s * 1.22, 3.25, 0.14, boss);
    upper.rotation.z = s * 0.42; upper.rotation.x = -0.2;
    mesh(sph(0.2, 14), DARKGOLD, s * 1.44, 2.78, 0.26, boss);       /* elbow */
    const fore = mesh(lathe([[0.16, 0], [0.2, -0.4], [0.3, -0.78], [0.34, -0.95]], 16),
      bossParts.robe.material, s * 1.5, 2.72, 0.3, boss);
    fore.rotation.z = s * 0.22; fore.rotation.x = -0.3;
    mesh(sph(0.21, 14), BONE, s * 1.66, 1.82, 0.52, boss);          /* bone hand */
    for (let f = 0; f < 4; f++) {
      const fin = mesh(cyl(0.032, 0.026, 0.34, 6), BONE,
        s * 1.66 + (f - 1.5) * 0.1, 1.6, 0.58, boss);
      fin.rotation.x = 0.45; fin.rotation.z = (f - 1.5) * 0.16;
      mesh(sph(0.04, 8), BONE2, s * 1.66 + (f - 1.5) * 0.11, 1.45, 0.66, boss);
    }
  }
  /* skull: cranium, cheekbones, jaw, teeth, glowing sockets */
  bossParts.skull = mesh(sph(0.56, 32), BONE, 0, 4.62, 0, boss);
  bossParts.skull.scale.set(0.92, 1.12, 0.98);
  for (const s of [-1, 1]) {
    mesh(sph(0.19, 16), BONE2, s * 0.34, 4.42, 0.36, boss).scale.set(1, 0.75, 0.8);
    mesh(sph(0.16, 14), DARK, s * 0.21, 4.72, 0.44, boss).scale.set(1, 1.15, 0.6);
  }
  mesh(box(0.56, 0.4, 0.46), BONE2, 0, 4.12, 0.16, boss);           /* jaw */
  for (let i = 0; i < 6; i++)
    mesh(box(0.07, 0.16, 0.05), BONE, -0.2 + i * 0.08, 4.32, 0.42, boss);
  for (let i = 0; i < 5; i++)
    mesh(box(0.06, 0.12, 0.05), BONE, -0.16 + i * 0.08, 4.02, 0.4, boss);
  bossParts.eyes = [];
  for (const s of [-1, 1]) {
    const eye = mesh(sph(0.075, 12), new THREE.MeshBasicMaterial({ color: 0xffd97a }),
      s * 0.21, 4.72, 0.54, boss);
    eye.castShadow = false; bossParts.eyes.push(eye);
    const eg = mesh(sph(0.15, 14), new THREE.MeshBasicMaterial({
      color: 0xffd97a, transparent: true, opacity: 0.2 }), s * 0.21, 4.72, 0.52, boss);
    eg.castShadow = false; bossParts.eyes.push(eg);
  }
  mesh(cone(0.1, 0.28, 4), DARK, 0, 4.5, 0.52, boss).rotation.x = Math.PI;
  const crack = mesh(box(0.03, 0.42, 0.03), DARK, 0.24, 4.98, 0.44, boss);
  crack.rotation.z = 0.35;
  /* crown with gems */
  bossParts.crown = new THREE.Group(); bossParts.crown.position.y = 5.22; boss.add(bossParts.crown);
  mesh(cyl(0.5, 0.55, 0.3, 22), GOLD, 0, 0, 0, bossParts.crown);
  const crownBand = mesh(tor(0.53, 0.05, 32), BRIGHTGOLD, 0, -0.14, 0, bossParts.crown);
  crownBand.rotation.x = Math.PI / 2;
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    mesh(cone(0.1, 0.52, 6), GOLD, Math.cos(a) * 0.48, 0.36, Math.sin(a) * 0.48, bossParts.crown);
    mesh(sph(0.055, 10), BRIGHTGOLD, Math.cos(a) * 0.48, 0.66, Math.sin(a) * 0.48, bossParts.crown);
    if (i % 2 === 0)
      mesh(sph(0.07, 10), M(0x7a1f2e, 0.25, 0.2, 0.35),
        Math.cos(a) * 0.54, 0, Math.sin(a) * 0.54, bossParts.crown);
  }
  /* curved horns */
  bossParts.horns = new THREE.Group(); boss.add(bossParts.horns);
  for (const s of [-1, 1]) {
    const h = mesh(tor(0.52, 0.11, 22, Math.PI * 0.72), BONE2, s * 0.42, 4.95, -0.05, bossParts.horns);
    h.rotation.z = s > 0 ? -0.5 : Math.PI + 0.5 - Math.PI * 0.72;
    h.rotation.y = s * 0.25;
    mesh(cone(0.09, 0.5, 10), BONE, s * 1.02, 5.42, -0.12, bossParts.horns)
      .rotation.z = s * -0.5;
  }
  /* great bell staff */
  const staff = mesh(cyl(0.07, 0.08, 4.4, 12), DARKGOLD, 1.95, 2.5, 0.62, boss);
  staff.rotation.z = 0.09;
  for (let i = 0; i < 4; i++) {
    const ring = mesh(tor(0.11, 0.03, 16), GOLD, 1.86 + i * 0.07, 1.2 + i * 0.85, 0.62, boss);
    ring.rotation.x = Math.PI / 2;
  }
  mesh(lathe([[0.08, 0.55], [0.32, 0.42], [0.4, 0.05], [0.56, -0.42], [0.6, -0.58]], 28),
    BRIGHTGOLD, 2.16, 4.85, 0.62, boss);
  mesh(sph(0.19, 14), DARKGOLD, 2.16, 4.18, 0.62, boss);
  mesh(sph(0.09, 12), M(0x7a1f2e, 0.25, 0.2, 0.4), 2.16, 5.48, 0.62, boss);
  bossParts.glow = new THREE.PointLight(0xe8c268, 22, 13, 1.9);
  bossParts.glow.position.set(0, 4.7, 1.4); boss.add(bossParts.glow);
}
const BOSS_SKINS = [ /* robe base, robe deep, torso, eye, crown, horns */
  ['#4a3a6e', '#2c2148', '#5a4a86', 0xffd97a, 0, 0],
  ['#6e4a1c', '#45300f', '#8a5f24', 0xffb45e, 1, 0],
  ['#1c4a5e', '#0f2e3c', '#256078', 0x9fd8ff, 0, 1],
  ['#2e4a22', '#1a2e13', '#3c602c', 0xd8ffb0, 0, 1],
  ['#3a2e6e', '#221a47', '#4a3c8a', 0xb48ae0, 0, 0],
  ['#5e241c', '#3a140f', '#7a3226', 0xff8a5e, 0, 1],
  ['#22223a', '#121222', '#30304e', 0xe8ecff, 0, 0],
  ['#2e1c4e', '#1a1032', '#3d2560', 0xffd97a, 1, 0]];
function setBoss(round) {
  const s = BOSS_SKINS[Math.min(7, Math.max(0, round))];
  bossParts.robe.material = robeMat(s[0], '#e8c268', s[1]);
  bossParts.torso.material = robeMat(s[2], '#e8c268', s[1]);
  bossParts.eyes.forEach(e => e.material.color.setHex(s[3]));
  bossParts.glow.color.setHex(s[3]);
  bossParts.crown.visible = !!s[4];
  bossParts.horns.visible = !!s[5];
}
setBoss(7);
let syncedRound = -1;
setInterval(() => {
  const m = document.body.innerText.match(/(\d) \/ 8/);
  if (m && +m[1] - 1 !== syncedRound) { syncedRound = +m[1] - 1; setBoss(syncedRound); }
}, 700);

/* ---- ambient embers ---- */
let emberGeo, emberPos;
{
  const n = 280; emberPos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    emberPos[i * 3] = (Math.random() - 0.5) * 19;
    emberPos[i * 3 + 1] = Math.random() * 8.5;
    emberPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
  }
  emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  scene.add(new THREE.Points(emberGeo, new THREE.PointsMaterial({
    color: 0xffb45e, size: 0.07, transparent: true, opacity: 0.75,
    blending: THREE.AdditiveBlending, depthWrite: false })));
}

/* ---- combat FX: big projectile + core, burst, double shockwave ---- */
const fxGroup = new THREE.Group(); scene.add(fxGroup);
let shake = 0;
const tweens = [];
function tween(dur, fn, done) { tweens.push({ t: 0, dur, fn, done }); }
function burst(at, colorHex, n = 130, speed = 3.4, size = 0.13) {
  const pos = new Float32Array(n * 3), vel = [];
  for (let i = 0; i < n; i++) {
    pos.set([at.x, at.y, at.z], i * 3);
    const a = Math.random() * Math.PI * 2, up = Math.random() * 1.6 - 0.25;
    const sp = speed * (0.35 + Math.random() * 0.85);
    vel.push([Math.cos(a) * sp, up * sp * 0.75, Math.sin(a) * sp]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({
    color: new THREE.Color(colorHex), size, transparent: true, opacity: 1,
    blending: THREE.AdditiveBlending, depthWrite: false }));
  fxGroup.add(pts);
  tween(0.95, (k, dt) => {
    for (let i = 0; i < n; i++) {
      vel[i][1] -= dt * 4.2;
      pos[i * 3] += vel[i][0] * dt; pos[i * 3 + 1] += vel[i][1] * dt;
      pos[i * 3 + 2] += vel[i][2] * dt;
      if (pos[i * 3 + 1] < 0.3) { pos[i * 3 + 1] = 0.3; vel[i][1] *= -0.35; }
    }
    geo.attributes.position.needsUpdate = true;
    pts.material.opacity = 1 - k * k;
  }, () => { fxGroup.remove(pts); geo.dispose(); });
}
function projectile(from, to, colorHex, big) {
  const n = big ? 340 : 240, pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({
    color: new THREE.Color(colorHex), size: big ? 0.26 : 0.2,
    transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending,
    depthWrite: false }));
  fxGroup.add(pts);
  const core = new THREE.Mesh(sph(big ? 0.34 : 0.23, 18),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex),
      transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending,
      depthWrite: false }));
  const coreGlow = new THREE.Mesh(sph(big ? 0.72 : 0.5, 18),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex),
      transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending,
      depthWrite: false }));
  fxGroup.add(core, coreGlow);
  const light = new THREE.PointLight(new THREE.Color(colorHex), big ? 55 : 34, 13, 1.8);
  fxGroup.add(light);
  const mid = from.clone().lerp(to, 0.5); mid.y += big ? 3.4 : 2.7;
  const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
  tween(0.72, k => {
    const head = curve.getPoint(Math.min(1, k * 1.18));
    core.position.copy(head); coreGlow.position.copy(head); light.position.copy(head);
    const pulse = 1 + Math.sin(k * 40) * 0.18;
    core.scale.setScalar(pulse); coreGlow.scale.setScalar(pulse);
    for (let i = 0; i < n; i++) {
      const u = Math.max(0, Math.min(1, k * 1.18 - i / n * 0.3));
      const p = curve.getPoint(u), spread = 0.08 + (i / n) * 0.3;
      pos[i * 3] = p.x + (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = p.y + (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = p.z + (Math.random() - 0.5) * spread;
    }
    geo.attributes.position.needsUpdate = true;
    const fade = k < 0.82 ? 1 : 1 - (k - 0.82) / 0.18;
    pts.material.opacity = 0.95 * fade;
    core.material.opacity = 0.95 * fade; coreGlow.material.opacity = 0.28 * fade;
    light.intensity = (big ? 55 : 34) * fade;
  }, () => { fxGroup.remove(pts, core, coreGlow, light); geo.dispose(); });
}
function shockwave(at, colorHex, maxR, vertical = false) {
  const ring = new THREE.Mesh(tor(1, 0.07, 80),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex),
      transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending,
      depthWrite: false }));
  ring.position.copy(at);
  if (!vertical) ring.rotation.x = Math.PI / 2;
  fxGroup.add(ring);
  tween(1.0, k => {
    const r = 0.4 + (1 - Math.pow(1 - k, 2.2)) * maxR;
    ring.scale.set(r, r, 1);
    ring.material.opacity = 0.95 * (1 - k);
  }, () => fxGroup.remove(ring));
}
const P_POS = new THREE.Vector3(-3.9, 3.6, 3.8);
const B_POS = new THREE.Vector3(BOSS_X, 5.1, BOSS_Z + 0.5);
let castT = 0, hurtT = 0, bossHitT = 0, bossCastT = 0;
window.__fx3d = {
  setBoss,
  attack(color) {           /* player card -> boss */
    castT = 1;
    projectile(P_POS, B_POS, color || '#ffd97a', false);
    setTimeout(() => {
      bossHitT = 1; shake = Math.max(shake, 0.2);
      burst(B_POS, color || '#ffd97a', 170, 4.2, 0.15);
      shockwave(B_POS.clone().setY(1.6), color || '#ffd97a', 4.4);
      shockwave(B_POS, color || '#ffd97a', 2.6, true);
    }, 500);
  },
  wardenAttack(color) {     /* boss -> player */
    bossCastT = 1;
    projectile(B_POS, P_POS, color || '#ff8a7a', false);
    setTimeout(() => {
      hurtT = 1; shake = Math.max(shake, 0.28);
      burst(P_POS, color || '#ff8a7a', 150, 3.6, 0.14);
      shockwave(P_POS.clone().setY(0.5), color || '#ff8a7a', 3.2);
    }, 500);
  },
  toll() {                  /* Ninth Toll ultimate: arena-wide */
    bossCastT = 1.7; shake = 0.62;
    shockwave(new THREE.Vector3(BOSS_X, 1.5, BOSS_Z), '#ffd97a', 10.5);
    setTimeout(() => shockwave(new THREE.Vector3(BOSS_X, 2.4, BOSS_Z), '#fff3d6', 9), 170);
    setTimeout(() => shockwave(new THREE.Vector3(BOSS_X, 3.4, BOSS_Z), '#e8c268', 7.2), 340);
    burst(new THREE.Vector3(BOSS_X, 6.4, BOSS_Z), '#ffd97a', 300, 6.5, 0.18);
    projectile(B_POS, P_POS, '#ffd97a', true);
    setTimeout(() => {
      hurtT = 1; shake = Math.max(shake, 0.45);
      burst(P_POS, '#ffd97a', 240, 5.2, 0.17);
    }, 520);
  },
  save() {
    shockwave(P_POS.clone().setY(0.45), '#ffd97a', 2.8);
    burst(P_POS.clone().setY(1.6), '#ffd97a', 110, 2.6, 0.13);
  },
};

/* ---- resize + render loop ---- */
function resize() {
  const w = arena.clientWidth || 980, h = arena.clientHeight || 470;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(arena); resize();
const clock = new THREE.Clock();
let fpsFrames = 0, fpsTime = 0;
window.__fx3d.fps = () => fpsFrames / Math.max(0.001, fpsTime);
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime;
  fpsFrames++; fpsTime += dt;
  for (let i = tweens.length - 1; i >= 0; i--) {
    const tw = tweens[i]; tw.t += dt;
    tw.fn(Math.min(1, tw.t / tw.dur), dt);
    if (tw.t >= tw.dur) { tweens.splice(i, 1); tw.done && tw.done(); }
  }
  player.position.y = 0.34 + Math.sin(t * 1.7) * 0.045;
  boss.position.y = 1.29 + Math.sin(t * 1.05 + 1) * 0.09;
  boss.rotation.y = -0.32 + Math.sin(t * 0.45) * 0.06;
  bigBell.rotation.z = Math.sin(t * 0.85) * 0.08;
  flames.forEach((f, i) => {
    f.scale.y = 1 + Math.sin(t * 9 + i * 2.1) * 0.24;
    f.scale.x = f.scale.z = 1 + Math.cos(t * 7.4 + i) * 0.12;
  });
  candleLight.intensity = 40 + Math.sin(t * 7.3) * 6;
  lanternLight.intensity = 12 + Math.sin(t * 8.1) * 2.2;
  bossParts.glow.intensity = 20 + Math.sin(t * 2.2) * 5;
  for (let i = 0; i < emberPos.length; i += 3) {
    emberPos[i + 1] += dt * 0.42; emberPos[i] += Math.sin(t + i) * dt * 0.07;
    if (emberPos[i + 1] > 9.5) emberPos[i + 1] = 0.15;
  }
  emberGeo.attributes.position.needsUpdate = true;
  if (castT > 0) { castT = Math.max(0, castT - dt * 2.1);
    playerArm.rotation.z = -Math.sin((1 - castT) * Math.PI) * 1.3;
    player.rotation.y = 0.72 + Math.sin((1 - castT) * Math.PI) * 0.22; }
  else player.rotation.y = 0.72;
  if (hurtT > 0) { hurtT = Math.max(0, hurtT - dt * 2.0);
    player.rotation.z = Math.sin(hurtT * Math.PI) * 0.2; }
  else player.rotation.z = 0;
  if (bossHitT > 0) { bossHitT = Math.max(0, bossHitT - dt * 2.4);
    boss.rotation.z = Math.sin(bossHitT * Math.PI) * 0.06; }
  else boss.rotation.z = 0;
  if (bossCastT > 0) { bossCastT = Math.max(0, bossCastT - dt * 1.5);
    boss.position.y += Math.sin(Math.min(1, bossCastT) * Math.PI) * 0.34; }
  shake = Math.max(0, shake - dt * 0.85);
  camera.position.set(
    CAM.x + Math.sin(t * 0.3) * 0.3 + (Math.random() - 0.5) * shake,
    CAM.y + Math.sin(t * 0.21) * 0.16 + (Math.random() - 0.5) * shake * 0.7,
    CAM.z);
  camera.lookAt(LOOK);
  renderer.render(scene, camera);
}
frame();
window.__fx3d.ready = true;
