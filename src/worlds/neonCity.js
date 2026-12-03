// NEON CITY (Karte 1) – Nachtstadt: Häuserblöcke mit Querstraßen, beleuchtete Fenster (Shader), Neon-Reklamen,
// Skyline im Hintergrund, Straßenlaternen mit Lichtkegeln, blinkende Warnlichter, Regen. Prozedural und periodisch.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  CORRIDOR_HALF, CORRIDOR_Y, mulberry32, buildPeriodicTerrain, makeTerrainMaterial, makeSkyDome,
  makeInstanced, verifyCorridor, makeWorldRoot, makeParticles
} from '../worldKit.js';

export const NEON_HORIZON = 0x1d1433;
const PERIOD = 900;
const SIDEWALK_END = 18;
const FRONT = 19.5;
const STREET = 18;
const NEON = [0xff2bd6, 0x22e6ff, 0x8a5cff, 0xff9a3c, 0x39ff88, 0xff3b5c];
const FACADES = [0x1b2130, 0x232838, 0x2a2633, 0x1d2a33, 0x30343c, 0x262230];

export function buildNeonCity() {
  const rng = mulberry32(1101);

  // ---------- Boden: Gehweg mit Bordstein, dahinter dunkler, nasser Asphalt ----------
  const heightFn = (s, d) => {
    const ad = Math.abs(d);
    if (ad <= CORRIDOR_HALF) return CORRIDOR_Y;
    if (ad < 11.5) return CORRIDOR_Y + (ad - CORRIDOR_HALF) / .5 * (0.12 - CORRIDOR_Y);
    if (ad <= SIDEWALK_END) return 0.12;
    return 0.05;
  };
  const groundMat = makeTerrainMaterial(`
    float ad = abs(vLocalPos.x);
    vec2 tileUV = vec2(vLocalPos.x, vLocalPos.z) / 1.5;
    vec2 g = abs(fract(tileUV) - 0.5);
    float joint = 1.0 - smoothstep(0.46, 0.49, max(g.x, g.y));
    vec3 sidewalk = vec3(0.12, 0.12, 0.14) * (0.8 + 0.3 * n1) * (0.75 + 0.25 * joint);
    vec3 asphaltC = vec3(0.035, 0.035, 0.05) * (0.8 + 0.4 * n1);
    col = mix(sidewalk, asphaltC, step(${SIDEWALK_END.toFixed(1)}, ad));
    col = mix(vec3(0.25, 0.25, 0.27), col, smoothstep(11.4, 11.9, ad));
  `, { roughness: .45 });
  const ground = buildPeriodicTerrain({ period: PERIOD, left: 600, right: 600, heightFn, material: groundMat, extraOffsets: [-11.5, 11.5, -SIDEWALK_END, SIDEWALK_END, -18.3, 18.3] });

  // ---------- Gebäude (ein Mesh, Fenster im Shader) ----------
  const bodies = [], neon = [], warn = [];
  function box(list, w, h, dpt, x, y, z, color, seed = 0) {
    const g = new THREE.BoxGeometry(w, h, dpt);
    g.translate(x, y, z);
    g.deleteAttribute('uv');
    const c = new THREE.Color(color), col = [], sd = [];
    for (let i = 0; i < g.attributes.position.count; i++) { col.push(c.r, c.g, c.b); sd.push(seed); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    if (list === bodies) g.setAttribute('aSeed', new THREE.Float32BufferAttribute(sd, 1));
    list.push(g);
  }
  // side: -1 links / +1 rechts; d0 = Abstand der Front; s0..s1 = Ausdehnung entlang der Straße
  function building(side, s0, s1, dFront, depth, height, withNeon) {
    const seed = rng() * 100;
    const x = side * (dFront + depth / 2), zc = -(s0 + s1) / 2, w = s1 - s0;
    box(bodies, depth, height, w, x, height / 2, zc, FACADES[Math.floor(rng() * FACADES.length)], seed);
    // Dachkante, Technik, Antennen
    box(bodies, depth + .4, .6, w + .4, x, height + .3, zc, 0x14161c, seed);
    if (rng() < .6) box(bodies, depth * .35, 3, w * .3, x + (rng() - .5) * depth * .3, height + 1.8, zc + (rng() - .5) * w * .3, 0x2c3038, seed);
    if (height > 85) { box(bodies, .3, 14, .3, x, height + 7, zc, 0x3a3e46, seed); box(warn, .7, .7, .7, x, height + 14.4, zc, 0xff1a1a); }
    if (!withNeon) return;
    const fx = side * (dFront - .15);                 // Fassade zur Straße
    const c1 = NEON[Math.floor(rng() * NEON.length)], c2 = NEON[Math.floor(rng() * NEON.length)];
    box(neon, .25, height * .9, .25, fx, height * .45, -s0 - .4, c1);        // senkrechte Kantenröhren
    box(neon, .25, height * .9, .25, fx, height * .45, -s1 + .4, c1);
    box(neon, .25, .3, w - .8, fx, height - 1.2, zc, c2);                     // Band oben
    box(neon, .25, .25, w - .8, fx, 4.2, zc, 0xffe6b0);                       // Ladenlicht
    if (rng() < .75) {                                                         // Reklametafel
      const bh = 4 + rng() * 6, bw = Math.min(w * .7, 6 + rng() * 8), by = 9 + rng() * Math.max(1, height - bh - 14);
      box(neon, .35, bh, bw, fx - side * .3, by, zc + (rng() - .5) * (w - bw) * .5, c2);
      box(neon, .4, bh * .25, bw * .8, fx - side * .4, by + bh * .1, zc, c1);
    }
    if (rng() < .5) {                                                          // senkrechtes Schild an der Ecke
      const sh = 8 + rng() * 10;
      box(neon, 1.6, sh, .35, fx - side * .9, 10 + sh / 2, -s0 - 2, c1);
    }
  }
  // Vordere Blöcke mit Querstraßen (beginnt/endet mit halber Straße -> Naht liegt in einer Straße)
  for (const side of [-1, 1]) {
    let s = STREET / 2 + (side > 0 ? 25 : 0);
    while (s < PERIOD - STREET / 2 - 30) {
      const blockEnd = Math.min(PERIOD - STREET / 2, s + 70 + rng() * 60);
      let b = s;
      while (b < blockEnd - 8) {
        const w = Math.min(blockEnd - b, 14 + rng() * 18);
        building(side, b, b + w, FRONT, 18 + rng() * 10, 18 + Math.pow(rng(), 1.6) * 60, true);
        building(side, b + rng() * 3, b + w - rng() * 3, FRONT + 34, 22 + rng() * 10, 45 + Math.pow(rng(), 1.3) * 90, false);
        b += w;
      }
      s = blockEnd + STREET;
    }
  }
  // Skyline in der Ferne
  for (let i = 0; i < 90; i++) {
    const side = rng() < .5 ? -1 : 1, d = 130 + Math.pow(rng(), .8) * 380, s = 20 + rng() * (PERIOD - 40), w = 20 + rng() * 30;
    building(side, s - w / 2, s + w / 2, d, 20 + rng() * 25, 80 + Math.pow(rng(), 1.5) * 190, false);
  }

  const facadeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .35 });
  facadeMat.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSeed;\nvarying float vSeed;\nvarying vec3 vObjPos;\nvarying vec3 vObjNormal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSeed = aSeed;\nvObjPos = transformed;\nvObjNormal = objectNormal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vSeed;\nvarying vec3 vObjPos;\nvarying vec3 vObjNormal;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec3 nrm = normalize(vObjNormal);
        if (abs(nrm.y) < 0.5) {
          float u = abs(nrm.x) > 0.5 ? vObjPos.z : vObjPos.x;
          vec2 cell = vec2(u / 3.0, (vObjPos.y - 0.6) / 3.6);
          vec2 id = floor(cell); vec2 fw = fract(cell);
          float inWin = step(0.16, fw.x) * step(fw.x, 0.84) * step(0.22, fw.y) * step(fw.y, 0.82) * step(5.5, vObjPos.y);
          float h = fract(sin(dot(id + vSeed * 17.13, vec2(12.9898, 78.233))) * 43758.5453);
          float lit = step(0.42, h);
          vec3 wc = mix(vec3(1.0, 0.7, 0.36), vec3(0.45, 0.75, 1.0), step(0.72, fract(h * 7.31)));
          totalEmissiveRadiance += wc * inWin * lit * (0.45 + 0.9 * fract(h * 3.7));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.015, 0.02, 0.035), inWin * (1.0 - lit));
        }`);
  };
  const city = new THREE.Mesh(mergeGeometries(bodies, false), facadeMat);
  city.name = 'world-buildings'; city.castShadow = false; city.receiveShadow = true;
  bodies.forEach(g => g.dispose());
  const neonMesh = new THREE.Mesh(mergeGeometries(neon, false), new THREE.MeshBasicMaterial({ vertexColors: true }));
  neonMesh.name = 'neon-signs';
  neon.forEach(g => g.dispose());
  const warnMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  const warnMesh = warn.length ? new THREE.Mesh(mergeGeometries(warn, false), warnMat) : null;
  if (warnMesh) warnMesh.name = 'neon-warnlights';

  // ---------- Straßenlaternen + Lichtkegel auf dem Gehweg ----------
  const lampPoleGeo = (() => {
    const pole = new THREE.CylinderGeometry(.07, .1, 7, 6); pole.translate(0, 3.5, 0);
    const arm = new THREE.BoxGeometry(1.4, .09, .09); arm.translate(-.7, 6.9, 0);
    return mergeGeometries([pole, arm].map(g => { g.deleteAttribute('uv'); return g; }), false);
  })();
  const lampHeadGeo = new THREE.BoxGeometry(.6, .14, .32); lampHeadGeo.translate(-1.3, 6.82, 0);
  const poolGeo = new THREE.CircleGeometry(3.3, 20); poolGeo.rotateX(-Math.PI / 2);
  const poles = [], heads = [], pools = [];
  for (let s = 10; s < PERIOD; s += 30) for (const side of [-1, 1]) {
    const d = side * 13.2, rot = side < 0 ? Math.PI : 0;          // Arm zeigt zur Straße, endet bei |x| = 11.8
    poles.push({ x: d, y: .12, z: -s, sx: 1, sy: 1, sz: 1, rotY: rot });
    heads.push({ x: d, y: .12, z: -s, sx: 1, sy: 1, sz: 1, rotY: rot });
    pools.push({ x: side * 15.1, y: .14, z: -s, sx: 1, sy: 1, sz: 1 });
  }

  const tile = new THREE.Group();
  tile.name = 'neon-tile';
  tile.add(ground, city, neonMesh);
  if (warnMesh) tile.add(warnMesh);
  tile.add(makeInstanced(lampPoleGeo, new THREE.MeshStandardMaterial({ color: 0x3a3f4a, roughness: .5, metalness: .7 }), poles, { name: 'neon-lamp-poles', castShadow: false }));
  tile.add(makeInstanced(lampHeadGeo, new THREE.MeshBasicMaterial({ color: 0xbfe9ff }), heads, { name: 'neon-lamp-heads', castShadow: false }));
  tile.add(makeInstanced(poolGeo, new THREE.MeshBasicMaterial({ color: 0x3a6a9a, transparent: true, opacity: .35, blending: THREE.AdditiveBlending, depthWrite: false }), pools, { name: 'neon-light-pools', castShadow: false }));

  const check = verifyCorridor(tile);

  const sky = makeSkyDome({ top: 0x02030a, mid: 0x0b0f2a, horizon: NEON_HORIZON, sunDir: [.3, .35, -1], sun: 0xdfe6ff, glow: 0x6a4cff, glowStrength: .15, sunSize: .9997, stars: .9 });
  const rain = makeParticles({ count: 2200, size: .06, color: 0xaabbee, fall: 28, sway: .2, opacity: .55, box: [-45, 45, 0, 30, -110, 25] });
  const blink = (move, dt, now) => { warnMat.color.setScalar(Math.sin(now * 3) > 0 ? 1 : .15); };
  const root = makeWorldRoot(tile, PERIOD, [sky, rain.points], [], [rain.update, blink]);
  const stats = { buildings: bodies.length, neonParts: neon.length, lamps: poles.length };
  const msg = `Neon City geladen: ${stats.buildings} Gebäudeteile, ${stats.neonParts} Neon-Elemente, ${stats.lamps} Laternen pro Kachel. ` +
    `Korridor ${check.ok ? 'frei' : 'NICHT frei'}: max. Bodenhöhe ${check.maxTerrainY.toFixed(2)}, Mesh-Vertices ${check.meshVerts}, Instanzen ${check.instancesNear}`;
  (check.ok ? console.log : console.warn)(msg);
  root.userData.check = { ...check, ...stats };
  return root;
}
