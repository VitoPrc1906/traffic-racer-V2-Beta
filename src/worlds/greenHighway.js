// GREEN HIGHWAY (Karte 2) – Voralpen: bewaldete Berge links, Wiesen, Bauernhöfe und See rechts.
// Vollständig prozedural (kein Download), periodisch -> nahtlose Endlosschleife.
import * as THREE from 'three';
import {
  CORRIDOR_HALF, CORRIDOR_Y, mulberry32, smoothstep, lerp, makePeriodicNoise, buildPeriodicTerrain,
  makeTerrainMaterial, makeSkyDome, makeWater, makeInstanced, coloredPart, mergeParts, verifyCorridor, makeWorldRoot
} from '../worldKit.js';

export const GREEN_HORIZON = 0xd3e3ea;
const PERIOD = 900;
const LEFT = 600, RIGHT = 600;
const LAKE_Y = -1.6;
const TREE_MIN = 18;   // Stamm-Mindestabstand zur Straßenmitte (Kronen bis ca. 4 m -> Rand >= 14 m)

export function buildGreenHighway() {
  const fbm = makePeriodicNoise(PERIOD, 22);
  const rng = mulberry32(2202);

  // ---------- Höhenprofil ----------
  function shoulder(ad) { const t = ad - CORRIDOR_HALF; return -0.25 - 0.6 * Math.exp(-((t - 6) ** 2) / 6); } // Bankett + Graben
  function lakeMask(s, d) {
    if (d <= 0) return 0;
    const t = d - CORRIDOR_HALF;
    return smoothstep(-0.02, 0.2, fbm(s + 431, d * .6, 300, 2)) * smoothstep(45, 95, t) * (1 - smoothstep(300, 420, t));
  }
  function land(s, d) {
    const ad = Math.abs(d), t = ad - CORRIDOR_HALF;
    const n1 = fbm(s, d, 150, 3), n2 = fbm(s + 300, d * 1.3, 75, 2);
    let h;
    if (d < 0) {
      h = (0.22 * t + 9 * Math.pow(t / 100, 2.2)) * (0.72 + 0.42 * (n1 * .5 + .5));
      h += n2 * 6 * smoothstep(0, 40, t);
      h = Math.min(h, 380 + n1 * 40);
    } else {
      h = 0.05 * t + 22 * (n1 * .5 + .5) * smoothstep(10, 90, t) + 45 * Math.pow(t / 400, 2) + n2 * 3 * smoothstep(0, 40, t);
      h = lerp(h, -6, lakeMask(s, d));
    }
    return h;
  }
  function heightFn(s, d) {
    const ad = Math.abs(d);
    if (ad <= CORRIDOR_HALF) return CORRIDOR_Y;
    return lerp(shoulder(ad), land(s, d), smoothstep(14, 26, ad));
  }
  function forest(s, d) {
    const ad = Math.abs(d);
    if (ad < TREE_MIN) return 0;
    const n = fbm(s + 77, d, 120, 2);
    const base = d < 0 ? 0.55 : 0.05;
    return Math.min(1, Math.max(0, smoothstep(-0.25, 0.35, n) * 0.9 + base - 0.25)) * (1 - lakeMask(s, d));
  }
  const slopeAt = (s, d) => Math.max(Math.abs(heightFn(s, d + 2) - heightFn(s, d - 2)), Math.abs(heightFn(s + 2, d) - heightFn(s - 2, d))) / 4;

  // ---------- Gelände ----------
  const terrainMat = makeTerrainMaterial(`
    vec3 meadow = mix(vec3(0.15, 0.29, 0.055), vec3(0.27, 0.40, 0.10), n2) * (0.8 + 0.35 * n1);
    vec3 forestFloor = mix(vec3(0.045, 0.09, 0.03), vec3(0.085, 0.14, 0.05), n1);
    vec3 rock = mix(vec3(0.25, 0.25, 0.24), vec3(0.46, 0.45, 0.42), smoothstep(0.25, 0.75, strata)) * (0.8 + 0.35 * n1);
    vec3 shore = vec3(0.32, 0.28, 0.19) * (0.8 + 0.3 * n1);
    col = mix(meadow, forestFloor, smoothstep(0.25, 0.7, extra));
    float fl = step(0.8, texture2D(uDetail, vLocalPos.xz * 0.9).r) * (1.0 - smoothstep(0.2, 0.5, extra));
    col = mix(col, vec3(0.92, 0.86, 0.4), fl * 0.3);
    col = mix(col, rock, smoothstep(0.42, 0.62, slope + (n2 - 0.5) * 0.25));
    col = mix(col, rock * 1.1, smoothstep(170.0, 260.0, vLocalPos.y + n3 * 40.0));
    float ad = abs(vLocalPos.x);
    col = mix(col, shore, (1.0 - smoothstep(-1.3, -0.4, vLocalPos.y)) * smoothstep(30.0, 45.0, ad));
    col = mix(vec3(0.34, 0.32, 0.28) * (0.85 + 0.3 * n1), col, smoothstep(11.5, 13.2, ad));
  `);
  const terrain = buildPeriodicTerrain({ period: PERIOD, left: LEFT, right: RIGHT, heightFn, attrFn: forest, material: terrainMat });

  // ---------- Bauernhöfe + Zäune (ein Mesh) ----------
  const parts = [], farms = [];
  const M = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  function gableRoof(width, depth, height, color, x, y, z) {
    const g = new THREE.CylinderGeometry(1, 1, width, 3, 1);
    g.rotateX(-Math.PI / 2);
    g.scale((depth + 1.2) / Math.sqrt(3), height / 1.5, 1);
    g.translate(0, height / 3, 0);
    return coloredPart(g, color, M(x, y, z));
  }
  function addFarm(s, d) {
    const w = 11 + rng() * 5, dp = 8 + rng() * 2.5;
    const g = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => heightFn(s + a * w / 2, d + b * dp / 2));
    const y0 = Math.min(...g) - .6, y1 = Math.max(...g);
    const x = d, z = -s;
    const front = -Math.sign(d) * (dp / 2 + .03);
    parts.push(coloredPart(new THREE.BoxGeometry(dp, y1 - y0 + 3.2, w), 0xeeeae0, M(x, (y0 + y1 + 3.2) / 2, z)));
    parts.push(coloredPart(new THREE.BoxGeometry(dp, 2.8, w), 0x6e4a2c, M(x, y1 + 3.2 + 1.4, z)));
    parts.push(gableRoof(w + 1.2, dp, 3.6, 0x4a3a32, x, y1 + 6.0, z));
    for (let i = -1; i <= 1; i++) {
      parts.push(coloredPart(new THREE.BoxGeometry(.12, 1.2, 1.1), 0x2b3238, M(x + front, y1 + 1.8, z + i * w * .28)));
      parts.push(coloredPart(new THREE.BoxGeometry(.5, .35, 1.6), 0xc8312c, M(x + front * 1.06, y1 + 4.0, z + i * w * .28))); // Geranien
    }
    parts.push(coloredPart(new THREE.BoxGeometry(.9, .15, w * .9), 0x5a3c24, M(x + front * 1.12, y1 + 3.6, z))); // Balkon
    // Scheune daneben
    const bs = s + (w / 2 + 9) * (rng() < .5 ? 1 : -1), bd = d + (rng() - .5) * 6;
    const bh = heightFn(bs, bd);
    parts.push(coloredPart(new THREE.BoxGeometry(9, 5.5, 12), 0x8e2f24, M(bd, bh + 2.5, -bs)));
    parts.push(gableRoof(12.8, 9, 3.4, 0x3c3c3e, bd, bh + 5.25, -bs));
    farms.push({ s, d, r: w / 2 + 3 }, { s: bs, d: bd, r: 8 });
  }
  let tries = 0;
  while (farms.length < 10 && tries++ < 400) {
    const s = 30 + rng() * (PERIOD - 60), d = 45 + rng() * 110;
    if (lakeMask(s, d) > .05 || heightFn(s, d) < 1 || slopeAt(s, d) > .18 || forest(s, d) > .4) continue;
    if (farms.some(f => Math.abs(f.s - s) < 90)) continue;
    addFarm(s, d);
  }
  // Holzzaun rechts entlang der Wiesen
  for (let s0 = 0; s0 < PERIOD; s0 += 30) {
    if (fbm(s0 + 900, 5, 150, 1) < -0.1) continue;
    for (let k = 0; k < 10; k++) {
      const s = s0 + k * 3, d = 23, y = heightFn(s, d);
      if (lakeMask(s, d) > 0) continue;
      parts.push(coloredPart(new THREE.BoxGeometry(.14, 1.3, .14), 0x6b5137, M(d, y + .55, -s)));
      const y2 = heightFn(s + 3, d);
      for (const ry of [.45, .95]) {
        const rail = new THREE.BoxGeometry(.06, .1, 3.05);
        rail.rotateX(Math.atan2(y2 - y, 3));
        parts.push(coloredPart(rail, 0x7a5d40, M(d, (y + y2) / 2 + ry, -s - 1.5)));
      }
    }
  }
  const buildings = mergeParts(parts, 'world-buildings');

  // ---------- Wald ----------
  const spruceGeo = (() => {
    const cones = [[.5, .5, .38], [.38, .42, .62], [.25, .34, .84]].map(([r, h, y]) => { const c = new THREE.ConeGeometry(r, h, 8); c.translate(0, y, 0); return c; });
    const merged = cones.reduce((acc, c) => acc ? mergeTwo(acc, c) : c, null);
    return merged;
  })();
  function mergeTwo(a, b) { const m = new THREE.BufferGeometry(); const pa = a.index ? a.toNonIndexed() : a, pb = b.index ? b.toNonIndexed() : b; const pos = new Float32Array([...pa.attributes.position.array, ...pb.attributes.position.array]); m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.computeVertexNormals(); return m; }
  const trunkGeo = new THREE.CylinderGeometry(.7, 1, 1, 6); trunkGeo.translate(0, .5, 0);
  const crownNear = new THREE.IcosahedronGeometry(1, 2), crownFar = new THREE.IcosahedronGeometry(1, 1);

  const spruces = [], trunks = [], leafyNear = [], leafyFar = [], rocks = [], bushes = [];
  const freeOfFarms = (s, d, r) => farms.every(f => Math.hypot(f.s - s, f.d - d) > f.r + r);
  let placed = 0; tries = 0;
  while (placed < 3200 && tries++ < 40000) {
    const s = rng() * PERIOD;
    const side = rng() < .62 ? -1 : 1;
    const d = side * (TREE_MIN + Math.pow(rng(), 1.15) * (side < 0 ? 480 : 420));
    const f = forest(s, d);
    if (rng() > f * .95 + .03) continue;
    const y0 = heightFn(s, d);
    if (y0 < 0 && d > 30) continue;
    if (slopeAt(s, d) > 1.3) continue;
    if (!freeOfFarms(s, d, 3)) continue;
    const gy = terrain.userData.sampleY;
    const y = Math.min(gy(s, d), gy(s, d + 1.5), gy(s, d - 1.5), gy(s + 1.5, d), gy(s - 1.5, d)) - .45;
    const near = Math.abs(d) < 140;
    const conifer = rng() < (d < 0 ? .72 : .45) + (y0 > 120 ? .25 : 0);
    if (conifer) {
      const h = 11 + rng() * 11, w = h * (.36 + rng() * .1);
      if (Math.abs(d) - w * .7 < CORRIDOR_HALF + 1) continue;
      trunks.push({ x: d, y, z: -s, sx: .25, sy: 2.2, sz: .25 });
      spruces.push({ x: d, y: y + 1.2, z: -s, sx: w, sy: h, sz: w, rotY: rng() * 6.28, color: rng() < .5 ? 0x1d3a24 : 0x264a2a, shade: .8 + rng() * .35 });
    } else {
      const r = 2.4 + rng() * 2.2, th = 3 + rng() * 3;
      if (Math.abs(d) - r < CORRIDOR_HALF + 2) continue;
      trunks.push({ x: d, y, z: -s, sx: .3, sy: th + r * .5, sz: .3 });
      (near ? leafyNear : leafyFar).push({ x: d, y: y + th + r * .55, z: -s, sx: r, sy: r * .85, sz: r * (.85 + rng() * .3), rotY: rng() * 6.28, color: [0x3c6b28, 0x4c7d2e, 0x5e8a34, 0x6f8f3a][Math.floor(rng() * 4)], shade: .85 + rng() * .3 });
    }
    placed++;
  }
  // Felsen links, Büsche an Waldrändern
  for (let i = 0; i < 160; i++) {
    const s = rng() * PERIOD, d = -(24 + rng() * 200);
    if (slopeAt(s, d) < .25 && rng() < .6) continue;
    const r = 1 + rng() * 3.5;
    rocks.push({ x: d, y: terrain.userData.sampleY(s, d) + r * .2, z: -s, sx: r * 1.3, sy: r * .8, sz: r, rotY: rng() * 6.28, color: 0x8a8a84, shade: .75 + rng() * .35 });
  }
  for (let i = 0; i < 260; i++) {
    const s = rng() * PERIOD, side = rng() < .5 ? -1 : 1, d = side * (17 + rng() * 40);
    if (lakeMask(s, d) > 0 || !freeOfFarms(s, d, 2)) continue;
    const r = .8 + rng() * 1.1;
    if (Math.abs(d) - r * 1.2 < CORRIDOR_HALF + 1) continue;
    bushes.push({ x: d, y: terrain.userData.sampleY(s, d) + r * .35, z: -s, sx: r * 1.2, sy: r * .8, sz: r, rotY: rng() * 6.28, color: rng() < .2 ? 0xd9d2b8 : 0x3d6a2a, shade: .8 + rng() * .35 });
  }

  const tile = new THREE.Group();
  tile.name = 'green-tile';
  tile.add(terrain, buildings);
  const white = () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9 });
  tile.add(makeInstanced(trunkGeo, new THREE.MeshStandardMaterial({ color: 0x4e3b2a, roughness: .95 }), trunks, { name: 'green-trunks' }));
  tile.add(makeInstanced(spruceGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9, flatShading: true }), spruces, { name: 'green-spruces' }));
  tile.add(makeInstanced(crownNear, white(), leafyNear, { name: 'green-leafy-near' }));
  tile.add(makeInstanced(crownFar, white(), leafyFar, { name: 'green-leafy-far', castShadow: false }));
  tile.add(makeInstanced(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .95, flatShading: true }), rocks, { name: 'green-rocks' }));
  tile.add(makeInstanced(new THREE.IcosahedronGeometry(1, 1), white(), bushes, { name: 'green-bushes' }));

  const check = verifyCorridor(tile);

  const sky = makeSkyDome({ top: 0x2c6dbf, mid: 0x86b8de, horizon: GREEN_HORIZON, sunDir: [-.5, .55, .3], glow: 0xfff0d0, glowStrength: .25 });
  const { water, uniforms } = makeWater({ width: 800, length: 4000, x: 430, y: LAKE_Y, shallow: 0x1d6a6a, deep: 0x123f55, farDist: 500, roughness: .08 });
  const root = makeWorldRoot(tile, PERIOD, [sky, water], [uniforms]);
  const stats = { farms: farms.length / 2, trees: spruces.length + leafyNear.length + leafyFar.length, rocks: rocks.length, bushes: bushes.length };
  const msg = `Green Highway geladen: ${stats.farms} Höfe, ${stats.trees} Bäume, ${stats.rocks} Felsen, ${stats.bushes} Büsche pro Kachel. ` +
    `Korridor ${check.ok ? 'frei' : 'NICHT frei'}: max. Geländehöhe ${check.maxTerrainY.toFixed(2)}, Mesh-Vertices ${check.meshVerts}, Instanzen ${check.instancesNear}`;
  (check.ok ? console.log : console.warn)(msg);
  root.userData.check = { ...check, ...stats };
  return root;
}
