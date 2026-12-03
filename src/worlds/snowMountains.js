// SNOW MOUNTAINS (Karte 4) – Hochalpen: Felsmassive links, verschneite Fichtenwälder, gefrorener See,
// Chalets mit warmem Licht, Schneestangen am Straßenrand, Schneefall. Prozedural und periodisch.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  CORRIDOR_HALF, CORRIDOR_Y, mulberry32, smoothstep, lerp, makePeriodicNoise, buildPeriodicTerrain,
  makeTerrainMaterial, makeSkyDome, makeInstanced, coloredPart, mergeParts, verifyCorridor, makeWorldRoot, makeParticles
} from '../worldKit.js';

export const SNOW_HORIZON = 0xe2ebf2;
const PERIOD = 900;
const LEFT = 600, RIGHT = 600;
const ICE_Y = -1.4;
const TREE_MIN = 19;

export function buildSnowMountains() {
  const fbm = makePeriodicNoise(PERIOD, 44);
  const rng = mulberry32(4404);

  // ---------- Höhenprofil ----------
  // Bankett + geräumter Schneewall (ab 11 m, also außerhalb des Korridors)
  const shoulder = ad => { const t = ad - CORRIDOR_HALF; return -0.3 + 1.2 * Math.exp(-((t - 2.5) ** 2) / 1.5); };
  function lakeMask(s, d) {
    if (d <= 0) return 0;
    const t = d - CORRIDOR_HALF;
    return smoothstep(-0.02, 0.2, fbm(s + 431, d * .6, 300, 2)) * smoothstep(50, 100, t) * (1 - smoothstep(200, 260, t));
  }
  function land(s, d) {
    const ad = Math.abs(d), t = ad - CORRIDOR_HALF;
    const n1 = fbm(s, d, 150, 3), n2 = fbm(s + 300, d * 1.3, 75, 2);
    const ridge = 1 - Math.abs(fbm(s + 600, d * .8, 225, 3));
    if (d < 0) {
      let h = (0.4 * t + 16 * Math.pow(t / 100, 2.3)) * (0.7 + 0.5 * (n1 * .5 + .5));
      h += ridge * 60 * smoothstep(60, 300, t) + n2 * 5 * smoothstep(0, 40, t);
      return Math.min(h, 560 + n1 * 60);
    }
    const base = 0.12 * t + 20 * (n1 * .5 + .5) * smoothstep(10, 90, t);
    const peaks = 420 * smoothstep(220, 560, t) * (0.55 + 0.5 * ridge);
    return lerp(base + peaks + n2 * 3 * smoothstep(0, 40, t), -5, lakeMask(s, d));
  }
  function heightFn(s, d) {
    const ad = Math.abs(d);
    if (ad <= CORRIDOR_HALF) return CORRIDOR_Y;
    return lerp(shoulder(ad), land(s, d), smoothstep(15, 28, ad));
  }
  function forest(s, d, h) {
    if (Math.abs(d) < TREE_MIN) return 0;
    const n = fbm(s + 77, d, 120, 2);
    return Math.max(0, Math.min(1, smoothstep(-0.3, 0.3, n) * 0.85 + 0.25)) * (1 - smoothstep(180, 300, h)) * (1 - lakeMask(s, d));
  }
  const slopeAt = (s, d) => Math.max(Math.abs(heightFn(s, d + 2) - heightFn(s, d - 2)), Math.abs(heightFn(s + 2, d) - heightFn(s - 2, d))) / 4;

  // ---------- Gelände: Schnee auf flachen Flächen, dunkler Fels an steilen Wänden ----------
  const terrainMat = makeTerrainMaterial(`
    vec3 snow = vec3(0.76, 0.81, 0.88) * (0.93 + 0.1 * n1);
    snow = mix(snow, vec3(0.6, 0.68, 0.82), n2 * 0.3);
    vec3 rockC = mix(vec3(0.13, 0.13, 0.14), vec3(0.32, 0.31, 0.3), smoothstep(0.25, 0.75, strata)) * (0.8 + 0.35 * n1);
    float snowAmt = 1.0 - smoothstep(0.5, 0.68, slope + (n2 - 0.5) * 0.3 - smoothstep(150.0, 350.0, vLocalPos.y) * 0.12);
    col = mix(rockC, snow, snowAmt);
    col = mix(col, col * vec3(0.84, 0.87, 0.9), extra * 0.5);
    float ad = abs(vLocalPos.x);
    col = mix(vec3(0.36, 0.36, 0.38) * (0.85 + 0.3 * n1), col, smoothstep(11.2, 12.6, ad));
  `);
  const terrain = buildPeriodicTerrain({ period: PERIOD, left: LEFT, right: RIGHT, heightFn, attrFn: (s, d, h) => forest(s, d, h), material: terrainMat });

  // ---------- Chalets (ein Mesh) ----------
  const parts = [], chalets = [];
  const M = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  function gable(width, depth, height, color, x, y, z) {
    const g = new THREE.CylinderGeometry(1, 1, width, 3, 1);
    g.rotateX(-Math.PI / 2);
    g.scale((depth + 1.6) / Math.sqrt(3), height / 1.5, 1);
    g.translate(0, height / 3, 0);
    return coloredPart(g, color, M(x, y, z));
  }
  function addChalet(s, d) {
    const w = 10 + rng() * 4, dp = 8 + rng() * 2;
    const g = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => heightFn(s + a * w / 2, d + b * dp / 2));
    const y0 = Math.min(...g) - .6, y1 = Math.max(...g);
    const x = d, z = -s, front = -Math.sign(d) * (dp / 2 + .03);
    parts.push(coloredPart(new THREE.BoxGeometry(dp, y1 - y0 + 2.8, w), 0x8a857d, M(x, (y0 + y1 + 2.8) / 2, z)));
    parts.push(coloredPart(new THREE.BoxGeometry(dp, 3.2, w), 0x4a3222, M(x, y1 + 2.8 + 1.6, z)));
    parts.push(gable(w + 1.6, dp, 4.2, 0x2e2420, x, y1 + 5.9, z));
    parts.push(gable(w + 1.4, dp - .2, 4.25, 0xeef3f8, x, y1 + 6.05, z));          // Schnee auf dem Dach
    for (let i = -1; i <= 1; i++) for (const fy of [1.6, 4.4]) {
      parts.push(coloredPart(new THREE.BoxGeometry(.12, 1.2, 1.2), 0xffbf63, M(x + front, y1 + fy, z + i * w * .28))); // warmes Licht
      parts.push(coloredPart(new THREE.BoxGeometry(.14, 1.3, .2), 0x2b1d14, M(x + front * 1.01, y1 + fy, z + i * w * .28 - .7)));
      parts.push(coloredPart(new THREE.BoxGeometry(.14, 1.3, .2), 0x2b1d14, M(x + front * 1.01, y1 + fy, z + i * w * .28 + .7)));
    }
    parts.push(coloredPart(new THREE.BoxGeometry(1, .15, w * .9), 0x3e2a1c, M(x + front * 1.13, y1 + 3.4, z)));
    parts.push(coloredPart(new THREE.BoxGeometry(.08, .8, w * .9), 0x3e2a1c, M(x + front * 1.24, y1 + 3.85, z)));
    parts.push(coloredPart(new THREE.BoxGeometry(1, 3, 1), 0x7c766e, M(x - front * .4, y1 + 8.5, z + w * .25)));     // Kamin
    chalets.push({ s, d, r: w / 2 + 3 });
  }
  let tries = 0;
  while (chalets.length < 5 && tries++ < 500) {
    const s = 30 + rng() * (PERIOD - 60);
    const d = rng() < .6 ? 40 + rng() * 80 : -(35 + rng() * 35);
    if (lakeMask(s, d) > .05 || heightFn(s, d) < 1 || slopeAt(s, d) > .22) continue;
    if (chalets.some(c => Math.abs(c.s - s) < 120)) continue;
    addChalet(s, d);
  }
  const buildings = chalets.length ? mergeParts(parts, 'world-buildings') : null;

  // ---------- Verschneite Fichte: Stufen aus grünen Kegeln mit weißen Schneekappen ----------
  const tierParts = [];
  for (const [r, h, y] of [[.5, .42, .3], [.41, .38, .5], [.31, .32, .68], [.2, .26, .85]]) {
    const green = new THREE.ConeGeometry(r, h, 8); green.translate(0, y, 0);
    tierParts.push(coloredPart(green, 0x1c3626));
    const hs = h * .55, rs = r * .6;
    const cap = new THREE.ConeGeometry(rs, hs, 8); cap.translate(0, y + h / 2 + .015 - hs / 2, 0);
    tierParts.push(coloredPart(cap, 0xf2f6fa));
  }
  const spruceGeo = mergeGeometries(tierParts, false);
  const trunkGeo = new THREE.CylinderGeometry(.7, 1, 1, 6); trunkGeo.translate(0, .5, 0);

  // Felsen mit Schnee oben (Vertexfarben nach Flächennormale)
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  { const n = rockGeo.attributes.normal, arr = []; for (let i = 0; i < n.count; i++) { const sn = n.getY(i) > .45; arr.push(...(sn ? [.85, .89, .94] : [.22, .22, .23])); } rockGeo.setAttribute('color', new THREE.Float32BufferAttribute(arr, 3)); }

  // Schneestangen orange/schwarz
  const poleGeo = mergeGeometries([
    coloredPart((() => { const c = new THREE.CylinderGeometry(.045, .045, 1.5, 6); c.translate(0, .75, 0); return c; })(), 0xe2661e),
    coloredPart((() => { const c = new THREE.CylinderGeometry(.045, .045, .5, 6); c.translate(0, 1.75, 0); return c; })(), 0x161616)
  ], false);

  const spruces = [], trunks = [], rocks = [], mounds = [], poles = [];
  const freeOfChalets = (s, d, r) => chalets.every(c => Math.hypot(c.s - s, c.d - d) > c.r + r);
  let placed = 0; tries = 0;
  while (placed < 2800 && tries++ < 40000) {
    const s = rng() * PERIOD;
    const side = rng() < .55 ? -1 : 1;
    const d = side * (TREE_MIN + Math.pow(rng(), 1.2) * 460);
    const y0 = heightFn(s, d);
    if (rng() > forest(s, d, y0) * .95 + .02) continue;
    if (y0 < 0 && d > 30) continue;
    if (slopeAt(s, d) > 1.2) continue;
    if (!freeOfChalets(s, d, 3)) continue;
    const h = 9 + rng() * 10, w = h * (.38 + rng() * .1);
    if (Math.abs(d) - w * .7 < CORRIDOR_HALF + 1) continue;
    const gy = terrain.userData.sampleY;
    const y = Math.min(gy(s, d), gy(s, d + 1.5), gy(s, d - 1.5), gy(s + 1.5, d), gy(s - 1.5, d)) - .45;
    trunks.push({ x: d, y, z: -s, sx: .22, sy: 1.8, sz: .22 });
    spruces.push({ x: d, y: y + 1, z: -s, sx: w, sy: h, sz: w, rotY: rng() * 6.28, color: 0xffffff, shade: .82 + rng() * .25 });
    placed++;
  }
  for (let i = 0; i < 220; i++) {
    const s = rng() * PERIOD, d = (rng() < .7 ? -1 : 1) * (20 + rng() * 230);
    if (slopeAt(s, d) < .3 && rng() < .55) continue;
    const r = 1.2 + rng() * 4;
    rocks.push({ x: d, y: terrain.userData.sampleY(s, d) + r * .15, z: -s, sx: r * 1.3, sy: r * .85, sz: r, rotY: rng() * 6.28, color: 0xffffff, shade: .85 + rng() * .2 });
  }
  for (let i = 0; i < 220; i++) {
    const s = rng() * PERIOD, d = (rng() < .5 ? -1 : 1) * (17 + rng() * 45);
    const r = 1 + rng() * 1.6;
    if (Math.abs(d) - r * 1.5 < CORRIDOR_HALF + 1 || lakeMask(s, d) > 0) continue;
    mounds.push({ x: d, y: terrain.userData.sampleY(s, d) - r * .25, z: -s, sx: r * 1.5, sy: r * .6, sz: r, rotY: rng() * 6.28, color: 0xeef3f8 });
  }
  for (let s = 0; s < PERIOD; s += 30) for (const d of [-12.4, 12.4]) poles.push({ x: d, y: terrain.userData.sampleY(s, d) - .2, z: -s, sx: 1, sy: 1, sz: 1, color: 0xffffff });

  const tile = new THREE.Group();
  tile.name = 'snow-tile';
  tile.add(terrain);
  if (buildings) tile.add(buildings);
  const vc = (o = {}) => new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .9, ...o });
  tile.add(makeInstanced(trunkGeo, new THREE.MeshStandardMaterial({ color: 0x3e2e22, roughness: .95 }), trunks, { name: 'snow-trunks' }));
  tile.add(makeInstanced(spruceGeo, vc({ flatShading: true }), spruces, { name: 'snow-spruces' }));
  tile.add(makeInstanced(rockGeo, vc({ flatShading: true }), rocks, { name: 'snow-rocks' }));
  tile.add(makeInstanced(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .85 }), mounds, { name: 'snow-mounds', castShadow: false }));
  tile.add(makeInstanced(poleGeo, vc({ roughness: .6 }), poles, { name: 'snow-poles', castShadow: false }));

  const check = verifyCorridor(tile);

  // Gefrorener See (glattes Eis, statisch)
  const ice = new THREE.Mesh(new THREE.PlaneGeometry(600, 4000), new THREE.MeshStandardMaterial({ color: 0xb9d6e6, roughness: .12, metalness: .1 }));
  ice.rotation.x = -Math.PI / 2; ice.position.set(320, ICE_Y, -400); ice.name = 'snow-ice'; ice.receiveShadow = true;
  const sky = makeSkyDome({ top: 0x2f5f9e, mid: 0xa8c6e0, horizon: SNOW_HORIZON, sunDir: [-.5, .35, .4], glow: 0xfff3e0, glowStrength: .3 });
  const snowfall = makeParticles({ count: 1600, size: .17, fall: 2.4, sway: .8, opacity: .85 });
  const root = makeWorldRoot(tile, PERIOD, [sky, ice, snowfall.points], [], [snowfall.update]);
  const stats = { chalets: chalets.length, trees: spruces.length, rocks: rocks.length, mounds: mounds.length };
  const msg = `Snow Mountains geladen: ${stats.chalets} Chalets, ${stats.trees} Fichten, ${stats.rocks} Felsen pro Kachel. ` +
    `Korridor ${check.ok ? 'frei' : 'NICHT frei'}: max. Geländehöhe ${check.maxTerrainY.toFixed(2)}, Mesh-Vertices ${check.meshVerts}, Instanzen ${check.instancesNear}`;
  (check.ok ? console.log : console.warn)(msg);
  root.userData.check = { ...check, ...stats };
  return root;
}
