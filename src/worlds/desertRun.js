// DESERT RUN (Karte 3) – Wüste im Abendlicht: rote Tafelberge mit Felsstufen links, Dünen und einzelne
// Felstürme rechts, Felsbögen, Säulenkakteen, Telegrafenleitung und ein verlassenes Diner. Prozedural und periodisch.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  CORRIDOR_HALF, CORRIDOR_Y, mulberry32, smoothstep, lerp, makePeriodicNoise, buildPeriodicTerrain,
  makeTerrainMaterial, makeSkyDome, makeInstanced, coloredPart, mergeParts, verifyCorridor, makeWorldRoot, makeParticles
} from '../worldKit.js';

export const DESERT_HORIZON = 0xf3c48e;
const PERIOD = 900;
const LEFT = 600, RIGHT = 600;
const POLE_D = 21;

export function buildDesertRun() {
  const fbm = makePeriodicNoise(PERIOD, 33);
  const rng = mulberry32(3303);

  // ---------- Höhenprofil ----------
  const shoulder = ad => -0.25 + 0.25 * smoothstep(11, 20, ad);
  const terrace = (h, step) => { const q = h / step, f = q - Math.floor(q); return step * (Math.floor(q) + smoothstep(.7, 1, f)); };
  function land(s, d) {
    const ad = Math.abs(d), t = ad - CORRIDOR_HALF;
    const n1 = fbm(s, d, 150, 3), n2 = fbm(s + 300, d * 1.3, 75, 2);
    const ripple = 2.2 * Math.pow(.5 + .5 * Math.sin(s * (2 * Math.PI * 6 / PERIOD) + d * .02 + n2 * 3), 2);
    if (d < 0) {
      // Tafelberge: Maske mit steilen Kanten, oben flach, in Stufen
      const m = smoothstep(-.02, .1, fbm(s + 120, d * .7, 225, 2) + smoothstep(40, 140, t) * .4 - .18);
      const top = 55 + 75 * (n1 * .5 + .5) + 60 * smoothstep(150, 450, t);
      const mesa = terrace(top * m, 16);
      return Math.max(mesa, ripple * smoothstep(5, 30, t) + n1 * 2.5 * smoothstep(0, 40, t));
    }
    const dune = 7 * Math.pow(.5 + .5 * Math.sin(s * (2 * Math.PI * 4 / PERIOD) + d * .011 + n2 * 3), 2) * smoothstep(18, 70, t) + n1 * 3.5 * smoothstep(0, 50, t);
    const bm = smoothstep(.36, .46, fbm(s + 700, d, 150, 2)) * smoothstep(110, 190, t);
    const butte = terrace((95 + 70 * (n1 * .5 + .5)) * bm, 22);
    return Math.max(dune + ripple * .6 * smoothstep(5, 30, t), butte);
  }
  function heightFn(s, d) {
    const ad = Math.abs(d);
    if (ad <= CORRIDOR_HALF) return CORRIDOR_Y;
    return lerp(shoulder(ad), land(s, d), smoothstep(13, 24, ad));
  }
  const slopeAt = (s, d) => Math.max(Math.abs(heightFn(s, d + 2) - heightFn(s, d - 2)), Math.abs(heightFn(s + 2, d) - heightFn(s - 2, d))) / 4;

  // ---------- Gelände: Sand mit Rippeln, rote Felsschichten mit hellen Bändern ----------
  const terrainMat = makeTerrainMaterial(`
    float rip = 0.5 + 0.5 * sin(vLocalPos.x * 0.9 + vLocalPos.z * ${(2 * Math.PI * 50 / PERIOD).toFixed(7)} + n1 * 5.0);
    vec3 sand = mix(vec3(0.66, 0.36, 0.15), vec3(0.80, 0.50, 0.24), n2) * (0.86 + 0.2 * n1) * (0.94 + 0.08 * rip);
    vec3 rockC = mix(vec3(0.40, 0.12, 0.05), vec3(0.62, 0.27, 0.10), smoothstep(0.25, 0.75, strata)) * (0.8 + 0.35 * n1);
    float band = smoothstep(0.42, 0.5, fract(vLocalPos.y * 0.045 + n2 * 0.25)) * (1.0 - smoothstep(0.55, 0.63, fract(vLocalPos.y * 0.045 + n2 * 0.25)));
    rockC = mix(rockC, vec3(0.74, 0.52, 0.32) * (0.85 + 0.25 * n1), band * 0.8);
    float rockMix = smoothstep(0.36, 0.58, slope + (n2 - 0.5) * 0.25);
    col = mix(sand, rockC, rockMix);
    col = mix(col, rockC * 1.15, smoothstep(35.0, 60.0, vLocalPos.y) * (1.0 - rockMix) * 0.55);
    float ad = abs(vLocalPos.x);
    col = mix(vec3(0.45, 0.33, 0.24) * (0.85 + 0.3 * n1), col, smoothstep(11.3, 13.0, ad));
  `);
  const terrain = buildPeriodicTerrain({ period: PERIOD, left: LEFT, right: RIGHT, heightFn, material: terrainMat });
  const gy = terrain.userData.sampleY;

  // ---------- Bauwerke: Felsbögen, Diner, Telegrafenmasten (ein Mesh) ----------
  const parts = [], blocked = [];
  const M = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  function addArch(s, d) {
    const R = 12 + rng() * 6, tube = 2.6 + rng() * 1.2;
    const g = new THREE.TorusGeometry(R, tube, 8, 22, Math.PI);
    g.scale(1, .9 + rng() * .3, 1);
    g.rotateY(Math.PI / 2);
    const base = Math.min(gy(s - R, d), gy(s + R, d)) - tube * .8;
    parts.push(coloredPart(g, 0x9c4524, M(d, base, -s)));
    blocked.push({ s, d, r: R + tube + 3 });
  }
  function addDiner(s, d) {
    const y = Math.min(gy(s - 10, d), gy(s + 10, d), gy(s, d - 6), gy(s, d + 6));
    const top = Math.max(gy(s - 10, d), gy(s + 10, d), gy(s, d - 6), gy(s, d + 6));
    const fx = d - 6;                                   // Front zur Straße (-x)
    parts.push(coloredPart(new THREE.BoxGeometry(10, top - y + 4.2, 18), 0xe9dfc8, M(d, (y + top + 4.2) / 2 - .3, -s)));
    parts.push(coloredPart(new THREE.BoxGeometry(10.6, .5, 18.6), 0x2aa3a0, M(d, top + 4.1, -s)));
    parts.push(coloredPart(new THREE.BoxGeometry(.15, 1.6, 14), 0x3a2f2a, M(fx - .05, top + 1.9, -s)));           // Fensterband
    parts.push(coloredPart(new THREE.BoxGeometry(.2, .7, 16), 0xd2302b, M(fx - .1, top + 3.4, -s)));             // rote Leiste
    parts.push(coloredPart(new THREE.BoxGeometry(8, .35, 9), 0xe9dfc8, M(d - 9, top + 4.6, -s - 14)));          // Tankdach
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) parts.push(coloredPart(new THREE.BoxGeometry(.35, 4.6, .35), 0xbdb3a0, M(d - 9 + a * 3, top + 2.3, -s - 14 + b * 3.5)));
    for (const b of [-1.4, 1.4]) parts.push(coloredPart(new THREE.BoxGeometry(.9, 1.7, .7), 0xd2302b, M(d - 9, top + .85, -s - 14 + b)));
    parts.push(coloredPart(new THREE.BoxGeometry(.4, 11, .4), 0x6b6b6b, M(d - 4, top + 5.5, -s + 12)));          // Schildmast
    parts.push(coloredPart(new THREE.BoxGeometry(.6, 3.2, 7), 0xf2b134, M(d - 4, top + 11.5, -s + 12)));
    parts.push(coloredPart(new THREE.BoxGeometry(.7, 1.1, 6), 0xd2302b, M(d - 4.05, top + 11.5, -s + 12)));
    blocked.push({ s, d, r: 22 }, { s: s + 14, d: d - 9, r: 8 });
  }
  let tries = 0, arches = 0;
  while (arches < 2 && tries++ < 300) {
    const side = rng() < .5 ? -1 : 1, s = 60 + rng() * (PERIOD - 120), d = side * (55 + rng() * 70);
    if (slopeAt(s, d) > .35 || blocked.some(b => Math.abs(b.s - s) < 150)) continue;
    addArch(s, d); arches++;
  }
  tries = 0;
  while (tries++ < 300) {
    const s = 60 + rng() * (PERIOD - 120), d = 40 + rng() * 8;
    if (slopeAt(s, d) > .25 || blocked.some(b => Math.abs(b.s - s) < 60)) continue;
    addDiner(s, d); break;
  }
  // Telegrafenmasten rechts + Leitungen
  const poleTops = [];
  for (let s = 0; s < PERIOD; s += 45) {
    const y = gy(s, POLE_D) - .3;
    parts.push(coloredPart(new THREE.BoxGeometry(.28, 9, .28), 0x5d4433, M(POLE_D, y + 4.5, -s)));
    parts.push(coloredPart(new THREE.BoxGeometry(2.6, .22, .22), 0x5d4433, M(POLE_D, y + 8.3, -s)));
    poleTops.push({ s, y });
  }
  const buildings = mergeParts(parts, 'world-buildings');
  const wire = [];
  for (let i = 0; i < poleTops.length; i++) {
    const a = poleTops[i], b = poleTops[(i + 1) % poleTops.length], sb = i + 1 === poleTops.length ? PERIOD : b.s;
    for (const dx of [-1.1, 0, 1.1]) for (let k = 0; k < 8; k++) {
      const f0 = k / 8, f1 = (k + 1) / 8, sag = f => -1.2 * 4 * f * (1 - f);
      wire.push(POLE_D + dx, lerp(a.y, b.y, f0) + 8.45 + sag(f0), -lerp(a.s, sb, f0),
        POLE_D + dx, lerp(a.y, b.y, f1) + 8.45 + sag(f1), -lerp(a.s, sb, f1));
    }
  }
  const wireGeo = new THREE.BufferGeometry(); wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wire, 3));
  const wires = new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0x2a201a }));
  wires.name = 'desert-wires';

  // ---------- Kakteen, Büsche, Felsen ----------
  const cactusGeo = (() => {
    const p = [];
    const cyl = (r, h, x, y, z, rz = 0) => { const c = new THREE.CylinderGeometry(r, r, h, 8); if (rz) c.rotateZ(rz); c.translate(x, y, z); return c; };
    const cap = (r, x, y, z) => { const c = new THREE.SphereGeometry(r, 8, 6); c.translate(x, y, z); return c; };
    p.push(cyl(.32, 5, 0, 2.5, 0), cap(.32, 0, 5, 0));
    p.push(cyl(.22, .9, .55, 2.2, 0, Math.PI / 2), cyl(.22, 1.8, 1, 3.05, 0), cap(.22, 1, 3.95, 0));
    p.push(cyl(.2, .7, -.45, 2.9, 0, Math.PI / 2), cyl(.2, 1.3, -.8, 3.5, 0), cap(.2, -.8, 4.15, 0));
    return mergeGeometries(p.map(g => { g.deleteAttribute('uv'); return g; }), false);
  })();
  const cacti = [], bushes = [], rocks = [];
  const free = (s, d, r) => blocked.every(b => Math.hypot(b.s - s, b.d - d) > b.r + r) && Math.abs(d - POLE_D) > 2;
  for (let i = 0, n = 0; n < 380 && i < 6000; i++) {
    const s = rng() * PERIOD, side = rng() < .5 ? -1 : 1, d = side * (16 + Math.pow(rng(), 1.4) * 260);
    if (!free(s, d, 2) || slopeAt(s, d) > .45 || Math.abs(d) - 1.6 < CORRIDOR_HALF + 1) continue;
    const sc = .6 + rng() * .8;
    cacti.push({ x: d, y: gy(s, d) - .3, z: -s, sx: sc, sy: sc * (.85 + rng() * .3), sz: sc, rotY: rng() * 6.28, color: 0x3f6b3a, shade: .8 + rng() * .3 }); n++;
  }
  for (let i = 0; i < 900; i++) {
    const s = rng() * PERIOD, side = rng() < .5 ? -1 : 1, d = side * (15 + Math.pow(rng(), 1.3) * 300);
    const r = .5 + rng() * .9;
    if (!free(s, d, 1) || Math.abs(d) - r * 1.3 < CORRIDOR_HALF + 1) continue;
    bushes.push({ x: d, y: gy(s, d) + r * .2, z: -s, sx: r * 1.3, sy: r * .7, sz: r, rotY: rng() * 6.28, color: rng() < .5 ? 0x8a8a5a : 0xa38a5c, shade: .8 + rng() * .3 });
  }
  for (let i = 0; i < 260; i++) {
    const s = rng() * PERIOD, side = rng() < .55 ? -1 : 1, d = side * (18 + rng() * 260);
    const r = .8 + rng() * (slopeAt(s, d) > .4 ? 6 : 2.5);
    if (!free(s, d, r) || Math.abs(d) - r * 1.4 < CORRIDOR_HALF + 1) continue;
    rocks.push({ x: d, y: gy(s, d) + r * .1, z: -s, sx: r * 1.4, sy: r * .8, sz: r, rotY: rng() * 6.28, color: 0x9a4a2a, shade: .75 + rng() * .35 });
  }

  const tile = new THREE.Group();
  tile.name = 'desert-tile';
  tile.add(terrain, buildings, wires);
  tile.add(makeInstanced(cactusGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .8 }), cacti, { name: 'desert-cacti' }));
  tile.add(makeInstanced(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .95, flatShading: true }), bushes, { name: 'desert-bushes', castShadow: false }));
  tile.add(makeInstanced(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .95, flatShading: true }), rocks, { name: 'desert-rocks' }));

  const check = verifyCorridor(tile);

  const sky = makeSkyDome({ top: 0x35558f, mid: 0xe2a46e, horizon: DESERT_HORIZON, sunDir: [-.45, .07, -1], sun: 0xfff0c8, glow: 0xff9a4a, glowStrength: .7, sunSize: .9994 });
  const dust = makeParticles({ count: 450, size: .09, color: 0xe8c49a, fall: .25, sway: 2.5, opacity: .45, box: [-50, 50, 0, 12, -120, 25] });
  const root = makeWorldRoot(tile, PERIOD, [sky, dust.points], [], [dust.update]);
  const stats = { arches, cacti: cacti.length, bushes: bushes.length, rocks: rocks.length };
  const msg = `Desert Run geladen: ${arches} Felsbögen, ${cacti.length} Kakteen, ${bushes.length} Büsche, ${rocks.length} Felsen pro Kachel. ` +
    `Korridor ${check.ok ? 'frei' : 'NICHT frei'}: max. Geländehöhe ${check.maxTerrainY.toFixed(2)}, Mesh-Vertices ${check.meshVerts}, Instanzen ${check.instancesNear}`;
  (check.ok ? console.log : console.warn)(msg);
  root.userData.check = { ...check, ...stats };
  return root;
}
