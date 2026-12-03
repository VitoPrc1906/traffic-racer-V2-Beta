// WORLD KIT – gemeinsame Bausteine für die Karten (aus der Amalfi-Technik abgeleitet)
//
// Koordinaten einer Kachel: x = d (Abstand zur Straßenmitte, negativ = links), y = Höhe, z = -s (s entlang der Straße).
// Die Straße (|x| <= 8.85 inkl. Leitplanken) wird nie verändert: das Gelände liegt im Korridor |x| <= CORRIDOR_HALF
// immer auf CORRIDOR_Y und keine Objekte ragen hinein.
// Endlosschleife: Höhenfunktion und Objektverteilung sind periodisch in s (Periode = Kachellänge),
// zwei identische Kacheln laufen mit der Fahrt und springen nahtlos zurück.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const CORRIDOR_HALF = 11;
export const CORRIDOR_Y = -0.3;

export function mulberry32(seed) {
  return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export function smoothstep(a, b, v) { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); }
export const lerp = THREE.MathUtils.lerp;

// Wertrauschen, periodisch in s (Periode muss ein Vielfaches der Zellgröße sein) -> Ergebnis -1..1
export function makePeriodicNoise(period, seed = 1) {
  const hash = (i, j, o) => {
    let h = Math.imul(i * 374761393 + j * 668265263 + o * 1442695041 + seed * 2246822519, 1274126177);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const fade = t => t * t * (3 - 2 * t);
  function noise(s, d, cell, octave) {
    const n = Math.max(1, Math.round(period / cell));
    const c = period / n;
    const fs = s / c, fd = d / c;
    const i0 = Math.floor(fs), j0 = Math.floor(fd);
    const u = fade(fs - i0), v = fade(fd - j0);
    const w = i => ((i % n) + n) % n;
    const a = hash(w(i0), j0, octave), b = hash(w(i0 + 1), j0, octave);
    const c2 = hash(w(i0), j0 + 1, octave), e = hash(w(i0 + 1), j0 + 1, octave);
    return lerp(lerp(a, b, u), lerp(c2, e, u), v) * 2 - 1;
  }
  return function fbm(s, d, cell = 150, octaves = 3) {
    let sum = 0, amp = 1, norm = 0, c = cell;
    for (let o = 0; o < octaves; o++) { sum += noise(s, d, c, o) * amp; norm += amp; amp *= .5; c /= 2; }
    return sum / norm;
  };
}

export function makeNoiseTexture(size = 256, seed = 7) {
  const rng = mulberry32(seed);
  let a = new Float32Array(size * size).map(() => rng());
  for (let pass = 0; pass < 2; pass++) {
    const b = new Float32Array(size * size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      let s = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += a[((y + dy + size) % size) * size + ((x + dx + size) % size)];
      b[y * size + x] = s / 9;
    }
    a = b;
  }
  let mn = Infinity, mx = -Infinity; for (const v of a) { mn = Math.min(mn, v); mx = Math.max(mx, v); }
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) { const v = Math.round(255 * (a[i] - mn) / (mx - mn)); data.set([v, v, v, 255], i * 4); }
  const tex = new THREE.DataTexture(data, size, size);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

// Querabstände: fein nahe der Straße, nach außen gröber
export function crossOffsets(left, right, extra = []) {
  const set = new Set([-CORRIDOR_HALF, CORRIDOR_HALF, ...extra]);
  for (let d = -40; d <= 40; d += 1.5) set.add(+d.toFixed(2));
  let d = 40, step = 2;
  while (d < right) { d = Math.min(right, d + step); set.add(+d.toFixed(2)); step = Math.min(20, step * 1.1); }
  d = -40; step = 2;
  while (d > -left) { d = Math.max(-left, d - step); set.add(+d.toFixed(2)); step = Math.min(20, step * 1.1); }
  return [...set].filter(v => v >= -left && v <= right).sort((a, b) => a - b);
}

// Periodisches Gelände. heightFn(s,d) muss für |d| <= CORRIDOR_HALF genau CORRIDOR_Y liefern.
// attrFn(s,d,h) -> optionaler Zusatzwert pro Vertex (z. B. Walddichte) für den Shader (Attribut aExtra).
export function buildPeriodicTerrain({ period, left, right, rowStep = 3, heightFn, attrFn, material, extraOffsets = [] }) {
  const ds = crossOffsets(left, right, extraOffsets);
  const rows = Math.round(period / rowStep);
  const pos = [], extra = [], idx = [];
  for (let r = 0; r <= rows; r++) {
    const s = (r / rows) * period;
    for (const d of ds) {
      const h = Math.abs(d) <= CORRIDOR_HALF ? CORRIDOR_Y : heightFn(s, d);
      pos.push(d, h, -s);
      extra.push(attrFn ? attrFn(s, d, h) : 0);
    }
  }
  const cols = ds.length;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols - 1; c++) {
    const a = r * cols + c, b = a + cols;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('aExtra', new THREE.Float32BufferAttribute(extra, 1));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  if (geo.attributes.normal.getY(Math.floor(cols / 2)) < 0) {
    for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
    geo.setIndex(idx);
    geo.computeVertexNormals();
  }
  const mesh = new THREE.Mesh(geo, material);
  mesh.name = 'world-terrain';
  mesh.receiveShadow = true;
  // Exakte Höhe des gezeichneten Dreiecksnetzes (für Bäume/Häuser), s periodisch
  const H = geo.attributes.position.array;
  const rowLen = period / rows;
  mesh.userData.sampleY = (s, d) => {
    s = ((s % period) + period) % period;
    const r = Math.min(rows - 1, Math.floor(s / rowLen));
    const v = s / rowLen - r;
    let lo = 0, hi = cols - 1;
    if (d <= ds[0]) { lo = 0; hi = 1; } else if (d >= ds[cols - 1]) { lo = cols - 2; hi = cols - 1; }
    else while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (ds[mid] <= d) lo = mid; else hi = mid; }
    const u = Math.min(1, Math.max(0, (d - ds[lo]) / (ds[lo + 1] - ds[lo])));
    const h = (rr, cc) => H[((rr) * cols + cc) * 3 + 1];
    const h00 = h(r, lo), h10 = h(r, lo + 1), h01 = h(r + 1, lo), h11 = h(r + 1, lo + 1);
    return u + v <= 1 ? h00 + u * (h10 - h00) + v * (h01 - h00) : h11 + (1 - u) * (h01 - h11) + (1 - v) * (h10 - h11);
  };
  return mesh;
}

// Geländematerial: Farbe kommt vollständig aus dem GLSL-Block `colorGLSL`, der `vec3 col` setzen muss.
// Verfügbar: vLocalPos, slope (0 flach .. 1 senkrecht), n1/n2/n3 (Detailrauschen), extra (aExtra), uDetail.
// Alle Texturfrequenzen entlang z sind ganzzahlige Vielfache von 1/period -> keine Naht in der Endlosschleife.
export function periodicScale(approx, period = 900) { return Math.max(1, Math.round(approx * period)) / period; }
export function makeTerrainMaterial(colorGLSL, { roughness = 1, period = 900 } = {}) {
  const f = v => periodicScale(v, period).toFixed(7);
  const noise = makeNoiseTexture();
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness, metalness: 0 });
  mat.onBeforeCompile = shader => {
    shader.uniforms.uDetail = { value: noise };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aExtra;\nvarying vec3 vLocalPos;\nvarying vec3 vLocalNormal;\nvarying float vExtra;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocalPos = transformed;\nvLocalNormal = objectNormal;\nvExtra = aExtra;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLocalPos;\nvarying vec3 vLocalNormal;\nvarying float vExtra;\nuniform sampler2D uDetail;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float slope = 1.0 - clamp(abs(normalize(vLocalNormal).y), 0.0, 1.0);
        float n1 = texture2D(uDetail, vLocalPos.xz * ${f(0.13)}).r;
        float n2 = texture2D(uDetail, vLocalPos.xz * ${f(0.021)} + 0.37).r;
        float n3 = texture2D(uDetail, vLocalPos.xz * ${f(0.0047)} + 0.71).r;
        float strata = texture2D(uDetail, vec2((vLocalPos.x + vLocalPos.z) * ${f(0.012)}, vLocalPos.y * 0.09)).r;
        float extra = vExtra;
        vec3 col = vec3(0.5);
        ${colorGLSL}
        diffuseColor.rgb = col;`);
  };
  return mat;
}

export function makeSkyDome({ top, mid, horizon, sunDir, sun = 0xfff1d6, glow = 0xffd6a0, glowStrength = .45, sunSize = .9995, stars = 0 }) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      uTop: { value: new THREE.Color(top) }, uMid: { value: new THREE.Color(mid) }, uHorizon: { value: new THREE.Color(horizon) },
      uSunDir: { value: new THREE.Vector3(...sunDir).normalize() }, uSun: { value: new THREE.Color(sun) }, uGlow: { value: new THREE.Color(glow) },
      uGlowStrength: { value: glowStrength }, uSunSize: { value: sunSize }, uStars: { value: stars }
    },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSun; uniform vec3 uGlow;
      uniform float uGlowStrength; uniform float uSunSize; uniform float uStars; varying vec3 vDir;
      float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.16, h));
        col = mix(col, uTop, smoothstep(0.14, 0.6, h));
        float sd = max(dot(d, uSunDir), 0.0);
        col += uGlow * (pow(sd, 6.0) * uGlowStrength + pow(sd, 40.0) * uGlowStrength * 1.3);
        col += uSun * smoothstep(uSunSize - 0.0004, uSunSize, sd) * 4.0;
        if (uStars > 0.0) { vec3 cell = floor(d * 260.0); float st = step(0.9965, hash(cell)); col += vec3(st) * uStars * smoothstep(0.05, 0.3, h); }
        col = mix(col, uHorizon, 1.0 - smoothstep(-0.05, 0.0, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(560, 32, 16), mat);
  sky.name = 'world-sky';
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  return sky;
}

// Wasserfläche (statisch), Wellen laufen mit der Fahrt (uOffset) mit.
export function makeWater({ width, length, x, y, z = -400, shallow, deep, farDist = 600, roughness = .12 }) {
  const uniforms = { uTime: { value: 0 }, uOffset: { value: 0 } };
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness, metalness: .05 });
  const sh = new THREE.Color(shallow), dp = new THREE.Color(deep);
  mat.onBeforeCompile = shader => {
    shader.uniforms.uTime = uniforms.uTime; shader.uniforms.uOffset = uniforms.uOffset;
    shader.uniforms.uShallow = { value: sh }; shader.uniforms.uDeep = { value: dp };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nuniform float uTime;\nuniform float uOffset;\nuniform vec3 uShallow;\nuniform vec3 uDeep;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        diffuseColor.rgb = mix(uShallow, uDeep, smoothstep(40.0, ${farDist.toFixed(1)}, abs(vWPos.x)));`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec2 wp = vec2(vWPos.x, vWPos.z - uOffset);
        float w1 = sin(wp.x * 0.21 + wp.y * 0.13 + uTime * 1.3);
        float w2 = sin(-wp.x * 0.17 + wp.y * 0.29 + uTime * 1.7);
        float w3 = sin(wp.x * 0.61 - wp.y * 0.53 + uTime * 2.4);
        normal = normalize(normal + (viewMatrix * vec4(0.045 * (w1 + 0.5 * w3), 0.0, 0.045 * (w2 + 0.5 * w3), 0.0)).xyz);`);
  };
  const water = new THREE.Mesh(new THREE.PlaneGeometry(width, length, 1, 1), mat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(x, y, z);
  water.receiveShadow = true;
  water.name = 'world-water';
  return { water, uniforms };
}

// Instanzen: items = [{ x, y, z, sx, sy, sz, rotY, color }]
export function makeInstanced(geometry, material, items, { name, castShadow = true } = {}) {
  const mesh = new THREE.InstancedMesh(geometry, material, Math.max(1, items.length));
  mesh.count = items.length;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
  items.forEach((it, i) => {
    q.setFromAxisAngle(up, it.rotY || 0);
    mesh.setMatrixAt(i, m.compose(new THREE.Vector3(it.x, it.y, it.z), q, new THREE.Vector3(it.sx, it.sy, it.sz)));
    if (it.color !== undefined) mesh.setColorAt(i, c.setHex(it.color).multiplyScalar(it.shade ?? 1));
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();
  mesh.castShadow = castShadow; mesh.receiveShadow = true;
  mesh.name = name || 'world-instances';
  return mesh;
}

// Einfärbte Bauteile für zusammengeführte Gebäude (1 Draw Call)
export function coloredPart(geometry, color, matrix) {
  if (matrix) geometry.applyMatrix4(matrix);
  const c = new THREE.Color(color), arr = [];
  for (let i = 0; i < geometry.attributes.position.count; i++) arr.push(c.r, c.g, c.b);
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(arr, 3));
  if (geometry.attributes.uv) geometry.deleteAttribute('uv');
  return geometry;
}
export function mergeParts(parts, name, roughness = .85) {
  // alle Teile vereinheitlichen (indiziert)
  const fixed = parts.map(p => (p.index ? p : (() => { const n = p.attributes.position.count; p.setIndex([...Array(n).keys()]); return p; })()));
  const geo = mergeGeometries(fixed, false);
  fixed.forEach(p => p.dispose());
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness }));
  mesh.name = name;
  mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
}

// Prüfung: nichts im Straßenkorridor (Kachel-Koordinaten)
export function verifyCorridor(tile) {
  let maxTerrainY = -Infinity, meshVerts = 0, instancesNear = 0;
  const m = new THREE.Matrix4(), p = new THREE.Vector3(), sc = new THREE.Vector3(), q = new THREE.Quaternion();
  tile.traverse(o => {
    if (o.name === 'world-terrain') {
      const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) if (Math.abs(pos.getX(i)) <= CORRIDOR_HALF) maxTerrainY = Math.max(maxTerrainY, pos.getY(i));
    } else if (o.isInstancedMesh) {
      // Abstand zur Straßenmitte nach unten abgeschätzt: Hüllkugel (mit echtem Mittelpunkt) und gedrehte Hüllbox
      o.geometry.computeBoundingSphere(); o.geometry.computeBoundingBox();
      const bs = o.geometry.boundingSphere, bb = o.geometry.boundingBox;
      const corners = [];
      for (const cx of [bb.min.x, bb.max.x]) for (const cy of [bb.min.y, bb.max.y]) for (const cz of [bb.min.z, bb.max.z]) corners.push(new THREE.Vector3(cx, cy, cz));
      const c = new THREE.Vector3(), v = new THREE.Vector3();
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, m); m.decompose(p, q, sc);
        c.copy(bs.center).applyMatrix4(m);
        const sphereDist = Math.abs(c.x) - bs.radius * Math.max(sc.x, sc.y, sc.z);
        let xmin = Infinity, xmax = -Infinity;
        for (const k of corners) { v.copy(k).applyMatrix4(m); xmin = Math.min(xmin, v.x); xmax = Math.max(xmax, v.x); }
        const boxDist = xmin < 0 && xmax > 0 ? 0 : Math.min(Math.abs(xmin), Math.abs(xmax));
        if (Math.max(sphereDist, boxDist) < CORRIDOR_HALF) instancesNear++;
      }
    } else if (o.isMesh) {
      o.updateMatrix();
      const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) { p.fromBufferAttribute(pos, i).applyMatrix4(o.matrix); if (Math.abs(p.x) < CORRIDOR_HALF) meshVerts++; }
    }
  });
  const ok = maxTerrainY <= CORRIDOR_Y + 1e-3 && meshVerts === 0 && instancesNear === 0;
  return { ok, maxTerrainY, meshVerts, instancesNear };
}

// Wurzel mit zwei scrollenden Kacheln + statischen Teilen (Himmel, Wasser)
export function makeWorldRoot(tile, period, statics = [], uniforms = [], updaters = []) {
  const root = new THREE.Group();
  root.name = 'world-root';
  const tiles = [tile, tile.clone()];
  tiles[0].position.z = 100;
  tiles[1].position.z = 100 - period;
  tiles.forEach(t => root.add(t));
  statics.forEach(o => root.add(o));
  root.userData = { tiles, period, uniforms, updaters, lastTime: 0 };
  return root;
}

export function scrollWorld(root, move) {
  const { tiles, period, uniforms } = root.userData;
  if (!tiles) return;
  for (const t of tiles) {
    t.position.z += move;
    if (t.position.z - period > 60) t.position.z -= period * tiles.length;
  }
  const now = performance.now() / 1000;
  const dt = root.userData.lastTime ? Math.min(.05, now - root.userData.lastTime) : 0;
  root.userData.lastTime = now;
  for (const u of uniforms) { u.uOffset.value += move; u.uTime.value = now; }
  for (const fn of root.userData.updaters || []) fn(move, dt, now);
}

export function disposeWorld(root) {
  const seen = new Set();
  root.traverse(o => {
    if (o.geometry && !seen.has(o.geometry)) { seen.add(o.geometry); o.geometry.dispose(); }
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const mt of mats) if (!seen.has(mt)) { seen.add(mt); mt.map?.dispose?.(); mt.dispose(); }
  });
}

// Partikel (Schneefall o. Ä.) in einem Kasten um die Kamera; fließen mit der Fahrt mit.
export function makeParticles({ count = 1800, box = [-60, 60, 0, 40, -130, 25], size = .16, color = 0xffffff, fall = 2.2, sway = .6, opacity = .9 }) {
  const [x0, x1, y0, y1, z0, z1] = box;
  const rng = mulberry32(99);
  const pos = new Float32Array(count * 3), phase = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = x0 + rng() * (x1 - x0); pos[i * 3 + 1] = y0 + rng() * (y1 - y0); pos[i * 3 + 2] = z0 + rng() * (z1 - z0);
    phase[i] = rng() * 6.28;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  // runder, weicher Punkt (ohne DOM)
  const S = 32, data = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const r = Math.hypot(x - S / 2 + .5, y - S / 2 + .5) / (S / 2);
    data.set([255, 255, 255, Math.round(255 * Math.max(0, 1 - r) ** 1.5)], (y * S + x) * 4);
  }
  const tex = new THREE.DataTexture(data, S, S); tex.needsUpdate = true; tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter;
  const mat = new THREE.PointsMaterial({ color, size, map: tex, transparent: true, opacity, depthWrite: false, sizeAttenuation: true });
  const points = new THREE.Points(geo, mat);
  points.name = 'world-particles';
  points.frustumCulled = false;
  const update = (move, dt, now) => {
    for (let i = 0; i < count; i++) {
      let y = pos[i * 3 + 1] - fall * dt * (.7 + .6 * ((i * 7919) % 100) / 100);
      let z = pos[i * 3 + 2] + move;
      if (y < y0) y += (y1 - y0);
      if (z > z1) z -= (z1 - z0);
      pos[i * 3] += Math.sin(now * 1.3 + phase[i]) * sway * dt;
      pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    }
    geo.attributes.position.needsUpdate = true;
  };
  return { points, update };
}
