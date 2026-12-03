// ITALIAN COAST (Karte 0) – Amalfi-Küstenstreifen aus amalfi-coast.glb  (v2)
//
// Alle Lagewerte sind aus den echten GLB-Koordinaten berechnet (nach der Root-Matrix gilt 1 Einheit = 1 m):
//  - Kachel 15/17701/12330 (West-Mitte) enthält eine 450 m lange, fast gerade 30-m-Höhenlinie:
//      z = ROAD_M * x + ROAD_C   für x in [ROAD_X0, ROAD_X0 + STRIP_LEN]
//  - Fahrtrichtung GLB +x (Osten) -> Spiel -z,  Meer GLB +z (Süden) -> Spiel +x (rechts)
//  - Maßstab 1.0, Straße auf dem Felsabsatz in ROAD_ELEVATION m Höhe -> Meeresspiegel im Spiel bei y = -ROAD_ELEVATION.
//
// v2: Die GLB liefert die Ferne (echte Berge, Küstenlinie). Der Nahbereich (bis ca. 75 m) wird an die Straße
// angepasst und selbst gestaltet: Natursteinmauer + Terrasse links, Grünstreifen + Felskante rechts,
// Fels-/Detail-Shader gegen die unscharfe Satellitentextur, mediterrane Bäume, Villen, Meer mit Farbverlauf.
// Die Straße wird NICHT verändert.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const ROAD_M = -0.0359113;
const ROAD_C = 214.155;
const ROAD_X0 = -930;
const STRIP_LEN = 450;
const ROAD_ELEVATION = 30;
const INLAND_WIDTH = 600;
const SEA_WIDTH = 150;

// Querprofil (d = Abstand zur Straßenmitte, negativ = Bergseite/links, positiv = Meerseite/rechts)
const CORRIDOR_HALF = 11;       // Leitplanke 8.85 m + Puffer: hier liegt nichts über CORRIDOR_Y
const CORRIDOR_Y = -0.3;
const WALL_IN = 12.0;           // Natursteinmauer links: Innenkante
const WALL_OUT = 12.7;          //                         Außenkante
const WALL_TOP = 2.6;           // Mauerhöhe über Fahrbahn
const TERRACE_END = 20;         // ebene Terrasse hinter der Mauer
const INLAND_BLEND_END = 75;    // ab hier Originalgelände
const VERGE_END = 15;           // Grünstreifen rechts
const SEA_BLEND_END = 40;       // ab hier Originalgelände (Klippe)

const GLB_BUILDING_MIN_IN = 80, GLB_BUILDING_MIN_SEA = 45;   // GLB-Häuser nur auf unverändertem Gelände
const GLB_TREE_MIN_IN = 75, GLB_TREE_MIN_SEA = 45;           // GLB-Bäume nur in der Ferne
const MIRROR_MARGIN = 6;
const SEA_LEVEL_Y = -ROAD_ELEVATION + 0.6;
export const SKY_HORIZON = 0xf2d6bb;   // Horizont-/Nebelfarbe für Karte 0
const USE_GLB_VEGETATION = false;      // GLB-Bäume (Low-Poly-Scheiben) ersetzt durch eigene Fernbäume

const TILE_DIGITS = '1770112330';
const TILE_LEN = STRIP_LEN * 2;

const ALPHA = Math.atan(ROAD_M);
const UX = Math.cos(ALPHA), UZ = Math.sin(ALPHA);
const NX = -UZ, NZ = UX;
const P0X = ROAD_X0, P0Z = ROAD_M * ROAD_X0 + ROAD_C;

function toStrip(x, z) { const dx = x - P0X, dz = z - P0Z; return { s: dx * UX + dz * UZ, d: dx * NX + dz * NZ }; }
function fromStrip(s, d) { return { x: P0X + s * UX + d * NX, z: P0Z + s * UZ + d * NZ }; }

const GLB_TO_GAME = new THREE.Matrix4().set(
  NX, 0, NZ, -(P0X * NX + P0Z * NZ),
  0, 1, 0, -ROAD_ELEVATION,
  -UX, 0, -UZ, (P0X * UX + P0Z * UZ),
  0, 0, 0, 1
);

function smoothstep(a, b, v) { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); }

// Gelände an die Straße anpassen (Höhen in GLB-Metern)
function corridorHeight(d, hOrig) {
  const road = ROAD_ELEVATION + CORRIDOR_Y;
  if (d < 0) {
    const ad = -d;
    if (ad <= WALL_IN) return road;
    const terrace = ROAD_ELEVATION + WALL_TOP - 0.1;
    if (ad <= TERRACE_END) return terrace;
    return THREE.MathUtils.lerp(terrace, hOrig, smoothstep(TERRACE_END, INLAND_BLEND_END, ad));
  }
  if (d <= VERGE_END) return road;
  return THREE.MathUtils.lerp(road, hOrig, smoothstep(VERGE_END, SEA_BLEND_END, d));
}

function mulberry32(seed) {
  return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// Exakte Abtastung der Original-Triangulierung (Höhe + UV)
function createTerrainSampler(mesh) {
  const geo = mesh.geometry;
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  const n = pos.count;
  const P = new Float64Array(n * 3);
  const v = new THREE.Vector3();
  let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
    P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z;
    minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x);
    minZ = Math.min(minZ, v.z); maxZ = Math.max(maxZ, v.z);
  }
  const idx = geo.index ? geo.index.array : Array.from({ length: n }, (_, i) => i);
  const CELLS = 48;
  const cw = (maxX - minX) / CELLS, ch = (maxZ - minZ) / CELLS;
  const buckets = Array.from({ length: CELLS * CELLS }, () => []);
  const cell = (x, z) => [
    Math.min(CELLS - 1, Math.max(0, Math.floor((x - minX) / cw))),
    Math.min(CELLS - 1, Math.max(0, Math.floor((z - minZ) / ch)))
  ];
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t], b = idx[t + 1], c = idx[t + 2];
    const xs = [P[a * 3], P[b * 3], P[c * 3]], zs = [P[a * 3 + 2], P[b * 3 + 2], P[c * 3 + 2]];
    const [i0, j0] = cell(Math.min(...xs), Math.min(...zs));
    const [i1, j1] = cell(Math.max(...xs), Math.max(...zs));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) buckets[j * CELLS + i].push(t);
  }
  return function sample(x, z) {
    const [i, j] = cell(x, z);
    for (const t of buckets[j * CELLS + i]) {
      const a = idx[t], b = idx[t + 1], c = idx[t + 2];
      const ax = P[a * 3], az = P[a * 3 + 2], bx = P[b * 3], bz = P[b * 3 + 2], cx = P[c * 3], cz = P[c * 3 + 2];
      const det = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
      if (Math.abs(det) < 1e-9) continue;
      const w1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / det;
      const w2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / det;
      const w3 = 1 - w1 - w2;
      if (w1 < -1e-6 || w2 < -1e-6 || w3 < -1e-6) continue;
      const h = w1 * P[a * 3 + 1] + w2 * P[b * 3 + 1] + w3 * P[c * 3 + 1];
      const u = uv ? w1 * uv.getX(a) + w2 * uv.getX(b) + w3 * uv.getX(c) : 0;
      const vv = uv ? w1 * uv.getY(a) + w2 * uv.getY(b) + w3 * uv.getY(c) : 0;
      return { h, u, v: vv };
    }
    return null;
  };
}

// Höhe des angepassten Geländes in Spielkoordinaten der Halbkachel (x = d, z = -s)
function makeGroundY(sample) {
  return (s, d) => {
    const { x, z } = fromStrip(s, d);
    const smp = sample(x, z);
    return corridorHeight(d, smp ? smp.h : 0) - ROAD_ELEVATION;
  };
}

// ---------- Texturen (ohne DOM, funktionieren auch im Node-Test) ----------
function makeNoiseTexture(size = 256, seed = 7) {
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

function makeStoneWallTexture() {
  const W = 128, H = 64, rng = mulberry32(21);
  const data = new Uint8Array(W * H * 4);
  const rowH = 16;
  for (let row = 0; row < H / rowH; row++) {
    let x = Math.floor(rng() * 20);
    const starts = [];
    while (x < W + 40) { starts.push(x); x += 18 + Math.floor(rng() * 22); }
    for (let k = 0; k < starts.length; k++) {
      const tone = 0.72 + rng() * 0.36, warm = rng() * 14;
      const base = [204 + warm, 188 + warm * .6, 160].map(c => c * tone);
      for (let px = starts[k]; px < (starts[k + 1] ?? W + 40); px++) for (let py = row * rowH; py < (row + 1) * rowH; py++) {
        const xx = ((px % W) + W) % W;
        const mortar = py % rowH < 2 || px - starts[k] < 2;
        const grain = 0.93 + rng() * 0.12;
        const c = mortar ? [92, 86, 76] : base.map(v => v * grain);
        data.set([Math.min(255, c[0]), Math.min(255, c[1]), Math.min(255, c[2]), 255], (py * W + xx) * 4);
      }
    }
  }
  const tex = new THREE.DataTexture(data, W, H);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

// ---------- Gelände ----------
function crossOffsets() {
  const set = new Set([-CORRIDOR_HALF, CORRIDOR_HALF, -WALL_IN, -WALL_OUT, -TERRACE_END, VERGE_END]);
  for (let d = -40; d <= 40; d += 1.5) set.add(+d.toFixed(2));
  let d = 40, step = 2;
  while (d < SEA_WIDTH) { d = Math.min(SEA_WIDTH, d + step); set.add(d); step = Math.min(12, step * 1.15); }
  d = -40; step = 2;
  while (d > -INLAND_WIDTH) { d = Math.max(-INLAND_WIDTH, d - step); set.add(d); step = Math.min(20, step * 1.1); }
  return [...set].sort((a, b) => a - b);
}

function makeTerrainMaterial(map, noise) {
  const mat = new THREE.MeshStandardMaterial({ map, roughness: 1, metalness: 0 });
  mat.onBeforeCompile = shader => {
    shader.uniforms.uDetail = { value: noise };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLocalPos;\nvarying vec3 vLocalNormal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocalPos = transformed;\nvLocalNormal = objectNormal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLocalPos;\nvarying vec3 vLocalNormal;\nuniform sampler2D uDetail;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        float slope = 1.0 - clamp(abs(normalize(vLocalNormal).y), 0.0, 1.0);
        float n1 = texture2D(uDetail, vLocalPos.xz * 0.13).r;
        float n2 = texture2D(uDetail, vLocalPos.xz * 0.021 + 0.37).r;
        float n3 = texture2D(uDetail, vLocalPos.xz * 0.0047 + 0.71).r;
        float strata = texture2D(uDetail, vec2((vLocalPos.x + vLocalPos.z) * 0.012, vLocalPos.y * 0.09)).r;
        float crack = texture2D(uDetail, vec2((vLocalPos.x - vLocalPos.z) * 0.05, vLocalPos.y * 0.31)).r;
        vec3 rockLight = vec3(0.74, 0.63, 0.47);
        vec3 rockDark = vec3(0.40, 0.33, 0.25);
        vec3 rock = mix(rockDark, rockLight, smoothstep(0.25, 0.75, strata)) * (0.8 + 0.38 * n1);
        rock *= 0.78 + 0.22 * smoothstep(0.2, 0.45, crack);
        // Macchia: grüne Buschflecken, die sich auch an steilen Hängen festkrallen
        vec3 green = mix(vec3(0.075, 0.15, 0.045), vec3(0.19, 0.27, 0.09), n1);
        float macchia = smoothstep(0.46, 0.62, n2 * 0.6 + n3 * 0.62 - slope * 0.32);
        rock = mix(rock, green, macchia * 0.9);
        float rockMix = smoothstep(0.32, 0.56, slope + (n2 - 0.5) * 0.3);
        vec3 ground = diffuseColor.rgb * vec3(0.98, 1.12, 0.84) * (0.72 + 0.5 * n1);
        ground = mix(ground, green * 1.35, 0.4 * smoothstep(0.35, 0.7, n3));
        vec3 col = mix(ground, rock, rockMix);
        // Brandung: heller Saum direkt über dem Meeresspiegel
        float foam = 1.0 - smoothstep(0.0, 1.3, vLocalPos.y - (${SEA_LEVEL_Y.toFixed(2)}));
        col = mix(col, vec3(0.86, 0.9, 0.88), foam * (0.55 + 0.4 * n1));
        diffuseColor.rgb = col;`);
  };
  return mat;
}

function buildTerrainHalf(sample, material) {
  const ds = crossOffsets();
  const rows = Math.round(STRIP_LEN / 3);
  const positions = [], uvs = [], indices = [];
  for (let r = 0; r <= rows; r++) {
    const s = (r / rows) * STRIP_LEN;
    for (const d of ds) {
      const { x, z } = fromStrip(s, d);
      const smp = sample(x, z) || { h: 0, u: 0, v: 0 };
      positions.push(d, corridorHeight(d, smp.h) - ROAD_ELEVATION, -s);
      uvs.push(smp.u, smp.v);
    }
  }
  const cols = ds.length;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols - 1; c++) {
    const a = r * cols + c, b = a + cols;
    indices.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  if (geo.attributes.normal.getY(Math.floor(cols / 2)) < 0) {
    for (let i = 0; i < indices.length; i += 3) [indices[i + 1], indices[i + 2]] = [indices[i + 2], indices[i + 1]];
    geo.setIndex(indices);
    geo.computeVertexNormals();
  }
  const mesh = new THREE.Mesh(geo, material);
  mesh.name = 'amalfi-terrain';
  mesh.receiveShadow = true;
  return mesh;
}

// ---------- Natursteinmauer links ----------
function buildStoneWall() {
  const tex = makeStoneWallTexture();
  tex.repeat.set(STRIP_LEN / 2.6, WALL_TOP / 1.3);
  const len = STRIP_LEN;
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(WALL_OUT - WALL_IN, WALL_TOP - CORRIDOR_Y, len),
    new THREE.MeshStandardMaterial({ map: tex, roughness: .95 })
  );
  wall.position.set(-(WALL_IN + WALL_OUT) / 2, (WALL_TOP + CORRIDOR_Y) / 2, -len / 2);
  wall.name = 'amalfi-wall';
  wall.receiveShadow = true; wall.castShadow = true;
  const cap = new THREE.Mesh(new THREE.BoxGeometry(WALL_OUT - WALL_IN + .2, .16, len), new THREE.MeshStandardMaterial({ color: 0xe6ddcb, roughness: .8 }));
  cap.position.set(-(WALL_IN + WALL_OUT) / 2, WALL_TOP + .08, -len / 2);
  cap.name = 'amalfi-wall-cap';
  cap.receiveShadow = true;
  return [wall, cap];
}

// ---------- Villen (alle in einem Mesh mit Vertexfarben = 1 Draw Call) ----------
const PLASTER = [0xe8c27a, 0xf2ece0, 0xe9b4a2, 0xf0d488, 0xd99a6c, 0xf5f0e6];
function coloredBox(w, h, d, color, m) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.applyMatrix4(m);
  const c = new THREE.Color(color), arr = [];
  for (let i = 0; i < g.attributes.position.count; i++) arr.push(c.r, c.g, c.b);
  g.setAttribute('color', new THREE.Float32BufferAttribute(arr, 3));
  g.deleteAttribute('uv');
  return g;
}
function coloredHipRoof(w, depth, h, color, m) {
  const g = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1);
  g.rotateY(Math.PI / 4);
  g.scale(depth, h, w);
  g.translate(0, h / 2, 0);
  g.applyMatrix4(m);
  const gi = g.index ? g : g;
  const c = new THREE.Color(color), arr = [];
  for (let i = 0; i < gi.attributes.position.count; i++) arr.push(c.r, c.g, c.b);
  gi.setAttribute('color', new THREE.Float32BufferAttribute(arr, 3));
  gi.deleteAttribute('uv');
  return gi.index ? gi : gi;
}
// Villa: Front zeigt zur Straße. center = (x=d, z=-s); facing = +1 (Front nach +x) oder -1
function addVilla(parts, rng, groundY, s, d, facing) {
  const width = 9 + rng() * 5;      // entlang der Straße
  const depth = 7 + rng() * 2.5;    // quer
  const floors = 2 + (rng() < .45 ? 1 : 0);
  const FH = 3.1;
  const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]].map(([a, b]) => groundY(s + a * width / 2, d + b * depth / 2));
  const yMin = Math.min(...corners) - .8, yMax = Math.max(...corners);
  const top = yMax + floors * FH;
  const plaster = PLASTER[Math.floor(rng() * PLASTER.length)];
  const M = (x, y, z) => new THREE.Matrix4().makeTranslation(d + x * facing, y, -s + z);
  // Sockel aus Naturstein bis zum Hang, darüber Putz
  parts.push(coloredBox(depth + .3, yMax - yMin + .4, width + .3, 0xb9a98c, M(0, (yMin + yMax + .4) / 2, 0)));
  parts.push(coloredBox(depth, top - yMax, width, plaster, M(0, (top + yMax) / 2, 0)));
  if (rng() < .62) {
    // Flachdach mit Brüstung (typisch Amalfi) + kleine Kuppel/Terrasse
    parts.push(coloredBox(depth + .25, .5, width + .25, 0xf3efe6, M(0, top + .25, 0)));
    parts.push(coloredBox(depth - .6, .52, width - .6, plaster, M(0, top + .27, 0)));
    if (rng() < .5) parts.push(coloredBox(2.4, 2.2, 2.6, plaster, M(-depth * .2, top + 1.1, width * .2)));
  } else {
    parts.push(coloredHipRoof(width + .8, depth + .8, 2.2 + rng(), 0xb4553a, M(0, top, 0)));
  }
  // Fenster mit grünen Läden + Balkon auf der Straßenseite
  const cols = Math.max(2, Math.floor(width / 2.6));
  for (let f = 0; f < floors; f++) {
    const wy = yMax + f * FH + 1.7;
    for (let c = 0; c < cols; c++) {
      const wz = (c - (cols - 1) / 2) * (width / cols);
      parts.push(coloredBox(.12, 1.45, .95, 0x2b3a44, M(depth / 2 + .02, wy, wz)));
      parts.push(coloredBox(.1, 1.5, .42, 0x3d6b4b, M(depth / 2 + .05, wy, wz - .72)));
      parts.push(coloredBox(.1, 1.5, .42, 0x3d6b4b, M(depth / 2 + .05, wy, wz + .72)));
    }
  }
  if (floors > 1) {
    const by = yMax + FH;
    parts.push(coloredBox(1.1, .18, width * .8, 0xece6d8, M(depth / 2 + .55, by, 0)));
    parts.push(coloredBox(.08, .9, width * .8, 0xf4f1ea, M(depth / 2 + 1.06, by + .5, 0)));
  }
  return { s, d, r: Math.max(width, depth) / 2 + 2 };
}

function buildVillas(rng, groundY) {
  const parts = [], spots = [];
  // vordere Reihe links (Bergseite), Front zur Straße (+x)
  for (let s = 18 + rng() * 15; s < STRIP_LEN - 18; s += 48 + rng() * 40) spots.push(addVilla(parts, rng, groundY, s, -(26 + rng() * 14), 1));
  // zweite Reihe höher am Hang
  for (let s = 40 + rng() * 30; s < STRIP_LEN - 20; s += 90 + rng() * 60) spots.push(addVilla(parts, rng, groundY, s, -(52 + rng() * 16), 1));
  // Klippenvillen rechts (Front zur Straße = -x)
  for (let s = 70 + rng() * 40; s < STRIP_LEN - 30; s += 150 + rng() * 80) spots.push(addVilla(parts, rng, groundY, s, 24 + rng() * 6, -1));
  const geo = mergeGeometries(parts, false);
  parts.forEach(p => p.dispose());
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .86 }));
  mesh.name = 'amalfi-villas';
  mesh.castShadow = true; mesh.receiveShadow = true;
  return { mesh, spots };
}

// ---------- Mediterrane Bäume (2 InstancedMeshes: Stämme + Kronen) ----------
const FLOWERS = [0xc4287c, 0xe0569e, 0xd23a6a, 0xf3eee6, 0xe98fb0];
function buildTrees(rng, groundY, villas) {
  const trunks = [], crowns = [];
  const free = (s, d, r = 0) => villas.every(v => Math.hypot(v.s - s, v.d - d) > v.r + r);
  const inStrip = s => s > 4 && s < STRIP_LEN - 4;
  const add = (kind, s, d) => {
    if (!inStrip(s)) return;
    // tiefster Punkt unter dem Stamm, damit am Hang nichts schwebt
    const y = Math.min(groundY(s, d), groundY(s + .8, d), groundY(s - .8, d), groundY(s, d + .8), groundY(s, d - .8)) - .3;
    if (y < SEA_LEVEL_Y + 2) return;
    const x = d, z = -s;
    if (kind === 'cypress') {
      const h = 7 + rng() * 5, r = .85 + rng() * .5;
      trunks.push([x, y, z, .18, 1.6, .18]);
      crowns.push([x, y + 1.2 + h / 2, z, r, h / 2, r, 0x2b4a2f]);
    } else if (kind === 'pine') {
      const h = 6 + rng() * 4, r = 2.8 + rng() * 1.6;
      trunks.push([x, y, z, .26, h, .26]);
      crowns.push([x, y + h + .4, z, r, 1.1 + rng() * .5, r * (.85 + rng() * .3), 0x3c5e33]);
    } else if (kind === 'lemon') {
      const r = .9 + rng() * .4;
      trunks.push([x, y, z, .1, .8, .1]);
      crowns.push([x, y + .8 + r * .7, z, r, r * .8, r, rng() < .5 ? 0x2f5a2a : 0x3a6a2e]);
    } else if (kind === 'flower') { // Bougainvillea / Oleander
      const r = .55 + rng() * .4;
      trunks.push([x, y, z, .04, .3, .04]);
      crowns.push([x, y + .35 + r * .6, z, r, r * .75, r, FLOWERS[Math.floor(rng() * FLOWERS.length)]]);
    } else { // olive
      const r = 1.6 + rng() * .9;
      trunks.push([x, y, z, .2, 1.6, .2]);
      crowns.push([x, y + 1.6 + r * .55, z, r, r * .65, r, 0x76845a]);
    }
  };
  // Zitronen-Terrasse hinter der Mauer, in Abschnitten
  for (let s = 6; s < STRIP_LEN - 6; s += 3.6) {
    if (Math.sin(s * .021) < -.25) continue;
    for (const d of [-15.4, -18.3]) if (free(s, d, 1.5) && rng() < .85) add('lemon', s + rng() * .6, d + rng() * .4);
  }
  // Zypressen (oft paarweise neben Villen), Pinien, Oliven am Hang
  for (const v of villas) if (v.d < 0) for (const off of [-1, 1]) if (rng() < .8) add('cypress', v.s + off * (v.r + 1.5), v.d + (rng() - .5) * 4);
  for (let i = 0; i < 70; i++) { const s = rng() * STRIP_LEN, d = -(22 + rng() * 55); if (free(s, d, 2)) add(rng() < .55 ? 'olive' : 'cypress', s, d); }
  for (let i = 0; i < 26; i++) { const s = rng() * STRIP_LEN, d = -(28 + rng() * 48); if (free(s, d, 4)) add('pine', s, d); }
  // Blüten: rechts im Grünstreifen, links über der Mauer, an den Villen
  for (let s = 8; s < STRIP_LEN - 8; s += 5 + rng() * 9) if (Math.sin(s * .037 + 1.3) > -.2) add('flower', s, 12.7 + rng() * 1.4);
  for (let s = 8; s < STRIP_LEN - 8; s += 4 + rng() * 7) if (Math.sin(s * .029) > .1 && free(s, -13.6, 1)) add('flower', s, -13.5 - rng() * .3);
  for (const v of villas) for (let k = 0; k < 4; k++) add('flower', v.s + (rng() - .5) * v.r * 1.6, v.d + Math.sign(-v.d) * (v.r * .55 + rng()));
  // Meerseite: einzelne Pinien und Büsche auf der Felskante
  for (let i = 0; i < 16; i++) { const s = rng() * STRIP_LEN, d = 19 + rng() * 14; if (free(s, d, 4)) add(rng() < .5 ? 'pine' : 'olive', s, d); }

  const trunkGeo = new THREE.CylinderGeometry(.7, 1, 1, 7); trunkGeo.translate(0, .5, 0);
  const crownGeo = new THREE.IcosahedronGeometry(1, 2);
  const trunkMesh = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ color: 0x5a4636, roughness: .95 }), trunks.length);
  const crownMesh = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9 }), crowns.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
  trunks.forEach(([x, y, z, sx, sy, sz], i) => trunkMesh.setMatrixAt(i, m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz))));
  crowns.forEach(([x, y, z, sx, sy, sz, col], i) => {
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * Math.PI * 2);
    crownMesh.setMatrixAt(i, m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz)));
    crownMesh.setColorAt(i, c.setHex(col).multiplyScalar(.85 + rng() * .3));
  });
  [trunkMesh, crownMesh].forEach(o => { o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere(); o.castShadow = true; o.receiveShadow = true; });
  if (crownMesh.instanceColor) crownMesh.instanceColor.needsUpdate = true;
  trunkMesh.name = 'amalfi-trunks'; crownMesh.name = 'amalfi-crowns';
  return [trunkMesh, crownMesh];
}

// ---------- Fernbäume am Hang (niedrige Polygonzahl) ----------
function buildFarTrees(rng, groundY, villas) {
  const trunks = [], crowns = [];
  const free = (s, d) => villas.every(v => Math.hypot(v.s - s, v.d - d) > v.r + 3);
  let tries = 0;
  while (crowns.length < 760 && tries++ < 8000) {
    const s = 5 + rng() * (STRIP_LEN - 10);
    const sea = rng() < .1;
    const d = sea ? 42 + rng() * 45 : -(72 + Math.pow(rng(), 1.3) * 300);
    if (!free(s, d)) continue;
    // Gruppen statt Gleichverteilung
    if (Math.sin(s * .031 + d * .045) + Math.sin(s * .011 - d * .023) < -.4) continue;
    const y0 = groundY(s, d);
    if (y0 < SEA_LEVEL_Y + 3) continue;
    const steep = Math.abs(groundY(s, d + 2) - groundY(s, d - 2)) / 4;
    if (steep > 1.4) continue;
    const y = Math.min(y0, groundY(s, d + 1.5), groundY(s, d - 1.5)) - .4;
    const k = rng();
    if (k < .35) { const h = 7 + rng() * 5, r = 3 + rng() * 2; trunks.push([d, y, -s, .3, h, .3]); crowns.push([d, y + h + .4, -s, r, 1.3 + rng() * .5, r, 0x3a5a30]); }
    else if (k < .55) { const h = 8 + rng() * 6, r = 1 + rng() * .5; trunks.push([d, y, -s, .2, 1.5, .2]); crowns.push([d, y + 1.2 + h / 2, -s, r, h / 2, r, 0x284629]); }
    else { const r = 2.2 + rng() * 2.4; crowns.push([d, y + r * .45, -s, r, r * .6, r, rng() < .5 ? 0x34502a : 0x56683f]); }
  }
  const trunkGeo = new THREE.CylinderGeometry(.7, 1, 1, 5); trunkGeo.translate(0, .5, 0);
  const crownGeo = new THREE.IcosahedronGeometry(1, 1);
  const tm = new THREE.InstancedMesh(trunkGeo, new THREE.MeshStandardMaterial({ color: 0x5a4636, roughness: .95 }), trunks.length);
  const cm = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .9, flatShading: true }), crowns.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
  trunks.forEach(([x, y, z, sx, sy, sz], i) => tm.setMatrixAt(i, m.compose(new THREE.Vector3(x, y, z), q.identity(), new THREE.Vector3(sx, sy, sz))));
  crowns.forEach(([x, y, z, sx, sy, sz, col], i) => {
    q.setFromAxisAngle(up, rng() * Math.PI * 2);
    cm.setMatrixAt(i, m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz)));
    cm.setColorAt(i, c.setHex(col).multiplyScalar(.8 + rng() * .35));
  });
  [tm, cm].forEach(o => { o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere(); o.castShadow = false; o.receiveShadow = true; });
  if (cm.instanceColor) cm.instanceColor.needsUpdate = true;
  tm.name = 'amalfi-far-trunks'; cm.name = 'amalfi-far-crowns';
  return [tm, cm];
}

// ---------- Himmel (Sunset Drive: warmer Horizont, Sonne über dem Meer) ----------
function buildSky() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      uTop: { value: new THREE.Color(0x3f7fc8) },
      uMid: { value: new THREE.Color(0x9cc3e0) },
      uHorizon: { value: new THREE.Color(SKY_HORIZON) },
      uSunDir: { value: new THREE.Vector3(.55, .1, -1).normalize() },
      uSun: { value: new THREE.Color(0xfff1d6) },
      uGlow: { value: new THREE.Color(0xffb878) }
    },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSun; uniform vec3 uGlow; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.16, h));
        col = mix(col, uTop, smoothstep(0.14, 0.6, h));
        float sd = max(dot(d, uSunDir), 0.0);
        col += uGlow * (pow(sd, 6.0) * 0.45 + pow(sd, 40.0) * 0.6);
        col += uSun * smoothstep(0.9993, 0.9997, sd) * 4.0;
        col = mix(col, uHorizon, 1.0 - smoothstep(-0.05, 0.0, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(560, 32, 16), mat);
  sky.name = 'amalfi-sky';
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  return sky;
}

// ---------- Original-GLB-Häuser (nur auf unverändertem Gelände), mediterran eingefärbt ----------
function buildGlbBuildings(mesh, isRoof) {
  const geo = mesh.geometry.clone();
  geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(GLB_TO_GAME, mesh.matrixWorld));
  const pos = geo.attributes.position;
  const feat = geo.attributes._featureindex;
  const n = pos.count;
  const key = i => (feat ? feat.getX(i) : 'v' + i);
  const bad = new Set();
  for (let i = 0; i < n; i++) {
    const d = pos.getX(i), s = -pos.getZ(i);
    const out = s < MIRROR_MARGIN || s > STRIP_LEN - MIRROR_MARGIN || d < -INLAND_WIDTH || d > SEA_WIDTH ||
      (d < 0 && d > -GLB_BUILDING_MIN_IN) || (d >= 0 && d < GLB_BUILDING_MIN_SEA);
    if (out) bad.add(key(i));
  }
  const src = geo.index ? geo.index.array : Array.from({ length: n }, (_, i) => i);
  const kept = [], feats = new Set();
  for (let t = 0; t < src.length; t += 3) {
    const a = src[t], b = src[t + 1], c = src[t + 2];
    if (bad.has(key(a)) || bad.has(key(b)) || bad.has(key(c))) continue;
    kept.push(a, b, c);
    feats.add(feat ? key(a) : 0);
  }
  if (!kept.length) return { mesh: null, count: 0 };
  geo.setIndex(kept);
  geo.clearGroups();
  // Farben je Haus
  const col = new THREE.Color(), arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = feat ? feat.getX(i) : 0;
    col.setHex(isRoof ? 0xb4553a : PLASTER[Math.abs(Math.round(k * 7919)) % PLASTER.length]);
    arr.set([col.r, col.g, col.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  geo.computeBoundingSphere();
  const out = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 }));
  out.name = mesh.name;
  out.castShadow = true; out.receiveShadow = true;
  return { mesh: out, count: feats.size };
}

function buildGlbVegetation(inst, sample) {
  const m = new THREE.Matrix4(), w = new THREE.Matrix4(), p = new THREE.Vector3();
  const keep = [];
  for (let i = 0; i < inst.count; i++) {
    inst.getMatrixAt(i, m);
    w.multiplyMatrices(inst.matrixWorld, m);
    p.setFromMatrixPosition(w);
    const { s, d } = toStrip(p.x, p.z);
    if (s < MIRROR_MARGIN || s > STRIP_LEN - MIRROR_MARGIN) continue;
    if (d < -INLAND_WIDTH || d > SEA_WIDTH) continue;
    if ((d < 0 && d > -GLB_TREE_MIN_IN) || (d >= 0 && d < GLB_TREE_MIN_SEA)) continue;
    const smp = sample(p.x, p.z);
    if (!smp || smp.h < 1) continue;
    keep.push(new THREE.Matrix4().multiplyMatrices(GLB_TO_GAME, w));
  }
  if (!keep.length) return null;
  const out = new THREE.InstancedMesh(inst.geometry, inst.material, keep.length);
  keep.forEach((g, i) => out.setMatrixAt(i, g));
  out.instanceMatrix.needsUpdate = true;
  out.computeBoundingSphere();
  out.name = inst.name;
  out.castShadow = false; out.receiveShadow = true;
  return out;
}

// ---------- Meer ----------
function buildSea() {
  const uniforms = { uTime: { value: 0 }, uOffset: { value: 0 } };
  const mat = new THREE.MeshStandardMaterial({ color: 0x1597ad, roughness: .14, metalness: .05 });
  mat.onBeforeCompile = shader => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uOffset = uniforms.uOffset;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSeaPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSeaPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSeaPos;\nuniform float uTime;\nuniform float uOffset;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float far = smoothstep(60.0, 650.0, vSeaPos.x);
        diffuseColor.rgb = mix(vec3(0.015, 0.40, 0.42), vec3(0.004, 0.075, 0.19), far);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec2 wp = vec2(vSeaPos.x, vSeaPos.z - uOffset);
        float w1 = sin(wp.x * 0.21 + wp.y * 0.13 + uTime * 1.3);
        float w2 = sin(-wp.x * 0.17 + wp.y * 0.29 + uTime * 1.7);
        float w3 = sin(wp.x * 0.61 - wp.y * 0.53 + uTime * 2.4);
        normal = normalize(normal + (viewMatrix * vec4(0.05 * (w1 + 0.5 * w3), 0.0, 0.05 * (w2 + 0.5 * w3), 0.0)).xyz);`);
  };
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000, 1, 1), mat);
  sea.rotation.x = -Math.PI / 2;
  sea.position.set(0, SEA_LEVEL_Y, -400);
  sea.receiveShadow = true;
  sea.name = 'amalfi-sea';
  return { sea, uniforms };
}

// ---------- Prüfung: nichts im Straßenkorridor ----------
function verifyCorridor(half) {
  let maxTerrainY = -Infinity, meshVerts = 0, instancesNear = 0;
  const m = new THREE.Matrix4(), p = new THREE.Vector3();
  half.traverse(o => {
    if (o.name === 'amalfi-terrain') {
      const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) if (Math.abs(pos.getX(i)) <= CORRIDOR_HALF) maxTerrainY = Math.max(maxTerrainY, pos.getY(i));
    } else if (o.isInstancedMesh) {
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, m); p.setFromMatrixPosition(m);
        const r = Math.max(m.elements[0], m.elements[2], m.elements[8], m.elements[10]) || 0; // grober Radius
        if (Math.abs(p.x) - Math.abs(r) < CORRIDOR_HALF) instancesNear++;
      }
    } else if (o.isMesh) {
      o.updateMatrix();
      const pos = o.geometry.attributes.position;
      const idx = o.geometry.index ? o.geometry.index.array : Array.from({ length: pos.count }, (_, i) => i);
      for (const i of idx) { p.fromBufferAttribute(pos, i).applyMatrix4(o.matrix); if (Math.abs(p.x) < CORRIDOR_HALF) meshVerts++; }
    }
  });
  return { maxTerrainY, meshVerts, instancesNear };
}

export function buildAmalfiCoast(gltf) {
  const src = gltf.scene;
  src.updateMatrixWorld(true);

  let terrainMesh = null;
  const buildingMeshes = [], vegetation = [];
  src.traverse(o => {
    if (!o.isMesh) return;
    const name = o.name || '';
    const onTile = name.replace(/\D/g, '').endsWith(TILE_DIGITS);
    if (o.isInstancedMesh) { if (onTile && /vegetation/.test(name)) vegetation.push(o); return; }
    if (/buildings/.test(name)) { if (onTile) buildingMeshes.push(o); return; }
    if (/water|terrain_base|terrain base/.test(name)) return;
    if (!o.geometry.attributes.uv) return;
    o.geometry.computeBoundingBox();
    const bb = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
    const mid = fromStrip(STRIP_LEN / 2, 0);
    if (mid.x > bb.min.x && mid.x < bb.max.x && mid.z > bb.min.z && mid.z < bb.max.z && bb.max.y - bb.min.y > 200) terrainMesh = o;
  });
  if (!terrainMesh) throw new Error('Amalfi: Geländekachel 15/17701/12330 nicht gefunden');

  const sample = createTerrainSampler(terrainMesh);
  const groundY = makeGroundY(sample);
  const rng = mulberry32(1906);

  const half = new THREE.Group();
  half.name = 'amalfi-half';
  half.add(buildTerrainHalf(sample, makeTerrainMaterial(terrainMesh.material.map, makeNoiseTexture())));
  half.add(...buildStoneWall());
  const villas = buildVillas(rng, groundY);
  half.add(villas.mesh);
  const trees = buildTrees(rng, groundY, villas.spots);
  half.add(...trees);
  const farTrees = buildFarTrees(rng, groundY, villas.spots);
  half.add(...farTrees);
  let glbHouses = 0, glbTrees = 0;
  for (const bm of buildingMeshes) { const r = buildGlbBuildings(bm, /roofs/.test(bm.name)); if (r.mesh) { half.add(r.mesh); if (/walls/.test(bm.name)) glbHouses += r.count; } }
  if (USE_GLB_VEGETATION) for (const vm of vegetation) { const im = buildGlbVegetation(vm, sample); if (im) { half.add(im); if (/trunks|bushes/.test(vm.name)) glbTrees += im.count; } }

  const check = verifyCorridor(half);

  const makeTile = () => {
    const tile = new THREE.Group();
    const a = half.clone(), b = half.clone();
    b.scale.z = -1;
    b.position.z = -TILE_LEN;
    tile.add(a, b);
    return tile;
  };
  const root = new THREE.Group();
  root.name = 'amalfi-coast';
  const tiles = [makeTile(), makeTile()];
  tiles[0].position.z = 100;
  tiles[1].position.z = 100 - TILE_LEN;
  tiles.forEach(t => root.add(t));
  root.userData.tiles = tiles;

  const { sea, uniforms } = buildSea();
  root.add(sea);
  root.add(buildSky());
  root.userData.seaUniforms = uniforms;

  const ok = check.maxTerrainY <= CORRIDOR_Y + 1e-3 && check.meshVerts === 0 && check.instancesNear === 0;
  const stats = { villas: villas.spots.length, ownTrees: trees[1].count, farTrees: farTrees[1].count, glbHouses, glbTrees };
  const msg = `Amalfiküste geladen (v3): ${stats.villas} Villen, ${stats.ownTrees} Bäume/Blüten nah, ${stats.farTrees} Fernbäume, ${glbHouses} GLB-Häuser pro Halbkachel. ` +
    `Korridor ${ok ? 'frei' : 'NICHT frei'}: max. Geländehöhe ${check.maxTerrainY.toFixed(2)}, Mesh-Vertices ${check.meshVerts}, Instanzen ${check.instancesNear}`;
  (ok ? console.log : console.warn)(msg);
  root.userData.check = { ...check, ...stats, ok };
  return root;
}

export function scrollCoast(root, move) {
  const tiles = root.userData.tiles;
  if (!tiles) return;
  for (const t of tiles) {
    t.position.z += move;
    if (t.position.z - TILE_LEN > 60) t.position.z -= TILE_LEN * tiles.length;
  }
  const u = root.userData.seaUniforms;
  if (u) { u.uOffset.value += move; u.uTime.value = performance.now() / 1000; }
}
