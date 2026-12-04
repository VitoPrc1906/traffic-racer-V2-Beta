// LEISTUNG (Handy): vereinfachte Verkehrsautos.
// Ein Automodell hat ~60 Materialien = ~60 Draw Calls pro Auto. Für Verkehr/Polizei (man sieht sie nur aus der Ferne)
// werden Teile mit ähnlichem Aussehen zu wenigen Meshes mit Vertex-Farben zusammengefasst:
// Lack (bleibt Original, wird weiter umgefärbt), übrige Karosserie, Scheiben, Front- und Rücklichter, je Rad ein Mesh.
// Räder bleiben eigene Knoten (drehen sich weiter). Dein eigenes Auto und die Garage benutzen dieses Modul NICHT.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const FRONT = /^(LED|Lens|Projector)$/i, REAR = /^(LED_Red|Lamp_RedDark|Lens_Red)$/i, PAINT = /^Paint_/i;
const INTERIOR = /^Steering_Wheel$/i;
// Texturierte Materialien: Durchschnittsfarbe statt Textur
const TEX_COLOR = [[/^(Tyre|Tread.*|Sidewall)$/i, 0x161616], [/^Carbon$/i, 0x1b1b1d], [/^Plastic$/i, 0x1e1e1e], [/^Trim$/i, 0x252525],
  [/^Mesh_Hex$/i, 0x111111], [/^Plate$/i, 0xe8e8e8]];

let MATS = null;
function mats() {
  if (MATS) return MATS;
  const m = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  MATS = {
    opaque: m({ roughness: .5, metalness: .35 }),
    wheel: m({ roughness: .6, metalness: .45 }),
    glass: m({ roughness: .08, metalness: .3, transparent: true, opacity: .55, depthWrite: false }),
    front: m({ roughness: .25, metalness: .2, name: 'LED' }),
    rear: m({ roughness: .3, metalness: .1, name: 'LED_Red' })
  };
  return MATS;
}

const _c = new THREE.Color();
function colorOf(mat) {
  const n = mat?.name || '';
  if (mat?.map) { const t = TEX_COLOR.find(([re]) => re.test(n)); return _c.set(t ? t[1] : 0x303030); }
  _c.copy(mat?.color || _c.set(0x808080));
  if (mat?.emissive && mat.emissiveIntensity > 0) {   // leuchtende Teile (LEDs) nicht schwarz werden lassen
    const e = mat.emissive, k = Math.min(1, mat.emissiveIntensity);
    _c.r = Math.max(_c.r, e.r * k); _c.g = Math.max(_c.g, e.g * k); _c.b = Math.max(_c.b, e.b * k);
  }
  return _c;
}

function merge(list) {
  const geos = [];
  const anyFlat = list.some(o => !o.geometry.index);
  for (const o of list) {
    let g = new THREE.BufferGeometry();
    g.setAttribute('position', o.geometry.attributes.position.clone());
    if (o.geometry.attributes.normal) g.setAttribute('normal', o.geometry.attributes.normal.clone());
    if (o.geometry.index) g.setIndex(o.geometry.index.clone());
    if (anyFlat && g.index) g = g.toNonIndexed();
    if (!g.attributes.normal) g.computeVertexNormals();
    g.applyMatrix4(o.matrix);
    const n = g.attributes.position.count, col = new Float32Array(n * 3), c = colorOf(Array.isArray(o.material) ? o.material[0] : o.material);
    for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geos.push(g);
  }
  const out = mergeGeometries(geos, false);
  geos.forEach(g => g.dispose());
  return out;
}

export function buildTrafficLod(root) {
  delete root.userData.rollingWheels;   // wird nach dem Kopieren neu gesetzt (sonst kopiert clone() die Räder als JSON)
  const M = mats(), containers = new Set();
  root.traverse(o => { if (o.isMesh && o.parent) containers.add(o.parent); });
  for (const c of containers) {
    if (INTERIOR.test(c.name)) { c.visible = false; continue; }
    const isWheel = /^Wheel_/i.test(c.name);
    const meshes = c.children.filter(o => o.isMesh && !o.isInstancedMesh && !o.userData.carLight);
    const b = { opaque: [], glass: [], front: [], rear: [], wheel: [] };
    for (const o of meshes) {
      if (!o.visible) { c.remove(o); continue; }
      const mt = Array.isArray(o.material) ? o.material[0] : o.material, n = mt?.name || '';
      if (PAINT.test(n)) continue;                      // Lack bleibt (Umfärben + Polizei-Lackierung)
      const k = isWheel ? 'wheel' : mt?.transparent ? 'glass' : FRONT.test(n) ? 'front' : REAR.test(n) ? 'rear' : 'opaque';   // Lampengläser bleiben durchsichtig
      b[k].push(o);
    }
    for (const [k, list] of Object.entries(b)) {
      if (!list.length) continue;
      const shadow = list.some(o => o.castShadow);
      list.forEach(o => c.remove(o));
      const mesh = new THREE.Mesh(merge(list), M[k]);
      mesh.name = 'lod-' + k; mesh.castShadow = shadow && (k === 'wheel' || k === 'opaque'); mesh.receiveShadow = false;
      c.add(mesh);
    }
  }
  return root;
}
