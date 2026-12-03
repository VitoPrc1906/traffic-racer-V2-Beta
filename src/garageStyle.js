// GARAGE: Lackierungen + Felgen (nur am Spielerauto; geteilte Modell-Materialien werden nie verändert, sondern ersetzt)
// und 3D-Garage (Drehscheibe + Kamerafahrt um das Auto).
// Gespeichert: trv_carStyle = { [autoIndex]: { paint, rim } }, trv_customsOwned = { p3: true, r2: true, ... } (gekaufte Lacke/Felgen gelten für alle Autos)
import * as THREE from 'three';
import { FINISHES, normalizeStyle } from './tuning.js';

export const PAINTS = [
  { name: 'ORIGINAL',      price: 0 },
  { name: 'RACING ROT',    color: 0xc4121d, rough: .28, metal: .45, price: 1200 },
  { name: 'MIDNIGHT BLAU', color: 0x0d1d4a, rough: .25, metal: .6,  price: 1200 },
  { name: 'GIFTGRÜN',      color: 0x8be000, rough: .3,  metal: .35, price: 1200 },
  { name: 'SUNSET ORANGE', color: 0xff6a00, rough: .3,  metal: .4,  price: 1200 },
  { name: 'MATT SCHWARZ',  color: 0x111214, rough: .78, metal: .2,  price: 1500 },
  { name: 'PERLWEISS',     color: 0xf2f0ea, rough: .22, metal: .35, price: 1500 },
  { name: 'VIOLETT',       color: 0x5a1a9e, rough: .25, metal: .65, price: 1500 },
  { name: 'PETROL',        color: 0x0b6e74, rough: .28, metal: .6,  price: 1500 },
  { name: 'PINK',          color: 0xff2d8a, rough: .3,  metal: .45, price: 1800 },
  { name: 'GOLD',          color: 0xc99a2e, rough: .2,  metal: .95, price: 3500 },
  { name: 'CHROM',         color: 0xdfe5ec, rough: .06, metal: 1,   price: 5000 }
];
export const RIMS = [
  { name: 'ORIGINAL',     price: 0 },
  { name: 'SCHWARZ MATT', color: 0x16171a, rough: .7,  metal: .4,  price: 900 },
  { name: 'GUNMETAL',     color: 0x3a3f46, rough: .35, metal: .9,  price: 900 },
  { name: 'BRONZE',       color: 0x8a5a2b, rough: .3,  metal: .9,  price: 1200 },
  { name: 'GOLD',         color: 0xd4a537, rough: .18, metal: 1,   price: 2500 },
  { name: 'CHROM',        color: 0xf0f3f7, rough: .05, metal: 1,   price: 3000 },
  { name: 'NEON',         color: 0x39ff88, rough: .3,  metal: .3,  price: 4000, glow: true }
];

// OPTISCHES TUNING: [Name, Preis] je Stufe (Index 0 = Serie, kostenlos)
export const OPTICS = {
  spoiler: { label: 'SPOILER',        items: [['SERIE', 0], ['LIPPE', 800], ['GT-FLÜGEL', 2500], ['DRAG-FLÜGEL', 3500]] },
  lower:   { label: 'TIEFERLEGUNG',   items: [['SERIE', 0], ['-4 CM', 600], ['-7 CM', 1200]] },
  neon:    { label: 'UNTERBODEN-NEON', items: [['AUS', 0], ['CYAN', 1500], ['MAGENTA', 1500], ['GIFTGRÜN', 1500], ['ROT', 1500], ['WEISS', 1500]] },
  tint:    { label: 'SCHEIBENTÖNUNG', items: [['AUS', 0], ['LEICHT', 500], ['DUNKEL', 900], ['LIMO', 1200]] },
  stripe:  { label: 'RENNSTREIFEN',   items: [['KEINE', 0], ['WEISS', 1000], ['SCHWARZ', 1000], ['ROT', 1000], ['GOLD', 1600]] },
  caliper: { label: 'BREMSSÄTTEL',    items: [['SERIE', 0], ['ROT', 500], ['GELB', 500], ['BLAU', 500], ['GRÜN', 500]] }
};
const NEON_COLORS = [0, 0x19e6ff, 0xff2bd6, 0x8bff1a, 0xff2020, 0xffffff];
const STRIPE_COLORS = [0, 0xf4f4f0, 0x0c0c0e, 0xc4121d, 0xd4a537];
const CALIPER_COLORS = [0, 0xd01616, 0xffcc00, 0x1d5bff, 0x2fd14a];
const TINT = [null, { c: .55, o: .72 }, { c: .3, o: .84 }, { c: .12, o: .94 }];

const isPaint = m => /^paint/i.test(m?.name || '');
const isGlass = m => /^glass$/i.test(m?.name || '');
const isCaliper = m => /^caliper/i.test(m?.name || '');
const isRim = m => /^alloy/i.test(m?.name || '');

function restyle(o, test, def, cacheKey) {
  const list = Array.isArray(o.material) ? o.material : [o.material];
  if (!list.some(test)) return;
  o.userData[cacheKey] = o.userData[cacheKey] || list.slice();          // Original-Materialien merken
  const orig = o.userData[cacheKey];
  const next = orig.map(m => {
    if (!test(m)) return m;
    if (!def.color && !def.stripe && !def.tint && !def.solid && !def.finish) return m;   // ORIGINAL
    const c = m.clone();
    if (def.tint) { c.color = m.color.clone().multiplyScalar(def.tint.c); c.transparent = true; c.opacity = Math.max(m.opacity ?? 1, def.tint.o); c.needsUpdate = true; return c; }
    if (def.solid) { c.color = new THREE.Color(def.solid); c.map = null; c.needsUpdate = true; return c; }
    if (def.color) { c.color = new THREE.Color(def.color); if (c.map) c.map = null; }   // Farbtextur würde die neue Farbe einfärben
    if (def.finish) {
      c.roughness = def.finish.rough; c.metalness = def.finish.metal;
      if (c.clearcoat !== undefined) { c.clearcoat = def.finish.coat; c.clearcoatRoughness = def.finish === FINISHES.matte ? .8 : .08; }
      if (def.finish.sheen && c.sheen !== undefined) { c.sheen = .6; c.sheenColor = new THREE.Color(0xffffff); }
      if (def.finish === FINISHES.matte) c.envMapIntensity = .35;
    } else if (def.rough !== undefined) { c.roughness = def.rough; c.metalness = def.metal; }
    if (def.glow) { c.emissive = new THREE.Color(def.color); c.emissiveIntensity = .9; }
    if (def.stripe) addStripe(c, o, def.stripe);
    c.needsUpdate = true;
    return c;
  });
  o.material = Array.isArray(o.material) ? next : next[0];
}

// Doppelter Rennstreifen in Fahrzeuglängsrichtung, in Objekt-Koordinaten des Lack-Meshes (Breitenachse automatisch ermittelt)
function addStripe(mat, mesh, stripe) {
  const color = stripe.c, type = stripe.t;
  const g = mesh.geometry; g.computeBoundingBox();
  const bb = g.boundingBox, root = findStyleRoot(mesh);
  // welche Geometrie-Achse zeigt in Fahrzeug-Querrichtung (x der Spielergruppe)?
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), m = new THREE.Matrix4().multiplyMatrices(inv, mesh.matrixWorld);
  let axis = 0, best = -1;
  ['x', 'y', 'z'].forEach((k, i) => { const d = new THREE.Vector3(i === 0, i === 1, i === 2).transformDirection(m); if (Math.abs(d.x) > best) { best = Math.abs(d.x); axis = i; } });
  const lo = bb.min.getComponent(axis), hi = bb.max.getComponent(axis), center = (lo + hi) / 2, W = hi - lo;
  const col = new THREE.Color(color);
  mat.onBeforeCompile = sh => {
    sh.uniforms.uStripeC = { value: col };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vStripe;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvStripe = abs(position.${'xyz'[axis]} - (${center.toFixed(5)})) / ${W.toFixed(5)};`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vStripe; uniform vec3 uStripeC;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float sA = ${type === 2 ? '1.0 - smoothstep(0.082, 0.086, vStripe)' : 'smoothstep(0.018, 0.022, vStripe) * (1.0 - smoothstep(0.098, 0.102, vStripe))'};
        diffuseColor.rgb = mix(diffuseColor.rgb, uStripeC, sA);`);
  };
  mat.customProgramCacheKey = () => 'stripe' + type + axis + center.toFixed(3) + W.toFixed(3) + color;
  mat.map = null;
}
function inWheel(o) { for (let p = o; p; p = p.parent) { if (/^Wheel_/i.test(p.name)) return true; if (p.userData?.styleRoot) return false; } return false; }
function findStyleRoot(o) { let r = o; while (r.parent && !r.userData.styleRoot) r = r.parent; return r; }

const carbon = () => new THREE.MeshStandardMaterial({ color: 0x0a0b0d, roughness: .55, metalness: .15, envMapIntensity: .35 });
let glowTex = null;
function neonTexture() {
  if (glowTex) return glowTex;
  const S = 64, d = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const r = Math.hypot((x - S / 2 + .5) / (S / 2), (y - S / 2 + .5) / (S / 2)); d.set([255, 255, 255, Math.round(255 * Math.max(0, 1 - r) ** 1.6)], (y * S + x) * 4); }
  glowTex = new THREE.DataTexture(d, S, S); glowTex.magFilter = glowTex.minFilter = THREE.LinearFilter; glowTex.needsUpdate = true; return glowTex;
}

// Maße der Karosserie im Koordinatensystem der Spieler-/Showroom-Gruppe (Heck = +z)
function bodyMetrics(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), v = new THREE.Vector3(), pts = [], meshes = [];
  root.traverse(o => {
    if (!o.isMesh || o.userData.styleAddon || !o.geometry?.attributes?.position || inWheel(o)) return;
    const mats = o.userData.origPaint || (Array.isArray(o.material) ? o.material : [o.material]);
    // Oberfläche: alle festen Karosserieteile (Lack, Carbon, Zierleisten) – aber kein Glas
    if (!mats.every(m => /^(glass|lens|lens_smoke)$/i.test(m?.name || ''))) meshes.push(o);
    if (!mats.some(isPaint)) return;
    const p = o.geometry.attributes.position, step = Math.max(1, Math.floor(p.count / 6000));
    for (let i = 0; i < p.count; i += step) pts.push(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv).clone());
  });
  if (!pts.length) return null;
  const box = new THREE.Box3().setFromPoints(pts);
  // Oberfläche von oben abtasten (lokale Koordinaten -> Welt -> Strahl nach unten)
  const paintMeshes = meshes.filter(o => (o.userData.origPaint || (Array.isArray(o.material) ? o.material : [o.material])).some(isPaint));
  const ray = new THREE.Raycaster(), down = new THREE.Vector3(0, -1, 0).transformDirection(root.matrixWorld);
  const cast = list => (x, z) => {
    const from = new THREE.Vector3(x, box.max.y + 2, z).applyMatrix4(root.matrixWorld);
    ray.set(from, down); ray.far = 10;
    const hit = ray.intersectObjects(list, false).find(h => h.face);
    return hit ? hit.point.clone().applyMatrix4(inv).y : null;
  };
  const surface = cast(meshes), paintSurface = cast(paintMeshes);
  // Breite der Karosserie bei Höhe z (ohne Spiegel: nur Punkte unterhalb 85 % der Höhe am Heck)
  const widthAt = z => { const xs = pts.filter(p => Math.abs(p.z - z) < .2).map(p => Math.abs(p.x)); return xs.length ? 2 * Math.max(...xs) : box.max.x - box.min.x; };
  return { box, pts, surface, paintSurface, widthAt, rearZ: box.max.z, width: box.max.x - box.min.x, length: box.max.z - box.min.z };
}

function addSpoiler(root, M, type) {
  const g = new THREE.Group(); g.userData.styleAddon = true;
  const mat = carbon();
  const box = (w, h, d, x, y, z, rx = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = true; m.userData.styleAddon = true; g.add(m); return m; };
  // hinterste Stelle suchen, an der die Karosserie oben noch eine Fläche hat (Kofferraumdeckel / Dachkante bei Kombis)
  let zw = M.rearZ - .12, yC = null;
  const minDeck = M.box.min.y + (M.box.max.y - M.box.min.y) * .62;      // Stoßstange überspringen -> Kofferraum bzw. Dachkante bei Kombis
  for (let z = M.rearZ - .08; z > M.rearZ - 1.4; z -= .04) { const y = M.surface(0, z); if (y !== null && y > minDeck) { zw = z; yC = y; break; } }
  if (yC === null) return;
  const Wz = M.widthAt(zw);
  if (type === 1) {
    // Lippe direkt auf der Abrisskante, folgt der Breite des Hecks
    const zl = zw - .05, yl0 = M.surface(0, zl), yl = yl0 !== null && yl0 > yC - .1 ? yl0 : yC;
    box(Wz * .72, .035, .16, 0, yl + .03, zl - .02, -.32);
  } else {
    const h = type === 2 ? .2 : .36, chord = type === 2 ? .3 : .42;
    // Stützen-Position suchen: beide Seiten müssen auf fester Karosserie stehen (nicht auf Glas / nicht neben dem Heck)
    let zs = null, xs = 0, yL = null, yR = null;
    search: for (let dz = chord * .5; dz < .7; dz += .04) for (const f of [.26, .22, .18, .14]) {
      const z = zw - dz, x = Wz * f, a = M.surface(-x, z + .03), b = M.surface(x, z + .03);
      if (a !== null && b !== null && a > yC - .12 && b > yC - .12) { zs = z; xs = x; yL = a; yR = b; break search; }
    }
    if (zs === null) return;
    const base = Math.max(yL, yR), top = base + h;
    const span = Math.min(Wz * .96, M.widthAt(zs) * .98);
    box(span, .035, chord, 0, top, zs + .02, -.1);                 // Flügelblatt
    for (const sgn of [-1, 1]) {
      box(.02, .13, chord + .04, sgn * span / 2, top + .02, zs + .02);     // Endplatten
      const yb = sgn < 0 ? yL : yR, hh = top - yb;
      box(.04, hh + .02, .07, sgn * xs, yb + hh / 2, zs + .03);           // Stütze bis auf die Oberfläche
    }
  }
  root.add(g);
}

function addNeon(root, M, color) {
  const g = new THREE.Group(); g.userData.styleAddon = true;
  color = new THREE.Color(color);
  const mat = new THREE.MeshBasicMaterial({ color, map: neonTexture(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .95 });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(M.width * 1.5, M.length * 1.15), mat);
  plane.rotation.x = -Math.PI / 2; plane.position.set(0, .035, (M.box.min.z + M.box.max.z) / 2); plane.userData.styleAddon = true; plane.renderOrder = 2;
  g.add(plane);
  // Leuchtstreifen unter den Schwellern
  const tube = new THREE.MeshBasicMaterial({ color });
  for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.BoxGeometry(.035, .035, M.length * .62), tube); t.position.set(s * M.width * .36, .13, (M.box.min.z + M.box.max.z) / 2); t.userData.styleAddon = true; g.add(t); }
  root.add(g);
}

// Werksflügel (Carbon-Dreiecke hinten über dem Kofferraumdeckel) ausblenden, solange ein eigener Spoiler montiert ist.
// Diffusor, Splitter usw. im selben Bauteil bleiben stehen. Die Geometrie wird nur für dieses Auto kopiert.
function hideFactoryWing(root, hide) {
  const carbonMeshes = [];
  root.traverse(o => { if (o.isMesh && !o.userData.styleAddon && !inWheel(o) && (Array.isArray(o.material) ? o.material : [o.material]).some(m => /^carbon$/i.test(m?.name || ''))) carbonMeshes.push(o); });
  carbonMeshes.forEach(o => { if (o.userData.origGeo) { o.geometry = o.userData.origGeo; delete o.userData.origGeo; } });
  if (!hide || !carbonMeshes.length) return;
  const M = bodyMetrics(root); if (!M) return;
  let deck = -Infinity;
  for (let z = M.rearZ - .05; z > M.rearZ - .8; z -= .05) { const y = M.paintSurface(0, z); if (y !== null) deck = Math.max(deck, y); }
  if (!Number.isFinite(deck)) return;
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  for (const o of carbonMeshes) {
    const g = o.geometry, pos = g.attributes.position, idx = g.index;
    const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    const tri = idx ? idx.count / 3 : pos.count / 3, keep = [];
    let removed = 0;
    for (let t = 0; t < tri; t++) {
      const i0 = idx ? idx.getX(t * 3) : t * 3, i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1, i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
      a.fromBufferAttribute(pos, i0).applyMatrix4(m); b.fromBufferAttribute(pos, i1).applyMatrix4(m); c.fromBufferAttribute(pos, i2).applyMatrix4(m);
      const cz = (a.z + b.z + c.z) / 3, cy = (a.y + b.y + c.y) / 3;
      if (cz > M.rearZ - .8 && cy > deck + .03) { removed++; continue; }
      keep.push(i0, i1, i2);
    }
    if (!removed) continue;
    const ng = g.clone(); ng.setIndex(keep); ng.computeBoundingSphere(); ng.computeBoundingBox();
    o.userData.origGeo = g; o.geometry = ng;
  }
}

// ---------- Räder: Drehpunkt (Pivot) je Rad für Spurbreite, Sturz, Felgengröße und Tieferlegung ----------
const WHEEL_RE = /^Wheel_(FL|FR|RL|RR)$/i;
const hexNum = c => typeof c === 'string' ? parseInt(c.slice(1), 16) : c;
// Vektor v (Koordinaten der Auto-Gruppe) als Verschiebung im lokalen System von node
function deltaIn(node, root, v) {
  const a = root.localToWorld(new THREE.Vector3()), b = root.localToWorld(v.clone());
  return node.worldToLocal(b).sub(node.worldToLocal(a));
}
function ensurePivot(w) {
  if (w.userData.pivot) return w.userData.pivot;
  const p = new THREE.Group(); p.name = 'Pivot_' + w.name; p.userData.wheelPivot = true;
  w.parent.add(p); p.position.copy(w.position); p.userData.base = p.position.clone();
  w.position.set(0, 0, 0); p.add(w); w.userData.pivot = p;
  return p;
}
// Lage der Räder im Ruhezustand (einmal je Auto gemessen)
function wheelRest(root, wheels) {
  if (root.userData.wheelRest) return root.userData.wheelRest;
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const rest = wheels.map(w => {
    const bb = new THREE.Box3(), v = new THREE.Vector3();
    w.traverse(o => { if (!o.isMesh || o.userData.styleAddon) return; const p = o.geometry.attributes.position, m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), st = Math.max(1, Math.floor(p.count / 1500)); for (let i = 0; i < p.count; i += st) bb.expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(m)); });
    const c = bb.getCenter(new THREE.Vector3());
    return { w, center: c, radius: (bb.max.y - bb.min.y) / 2, side: Math.sign(c.x) || 1, bottom: bb.min.y };
  });
  // Bodenfreiheit der Karosserie (ohne Räder) -> begrenzt die Tieferlegung
  let bottom = Infinity; const v = new THREE.Vector3();
  root.traverse(o => { if (!o.isMesh || !o.visible || o.userData.styleAddon || inWheel(o)) return; const p = o.geometry.attributes.position, m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), st = Math.max(1, Math.floor(p.count / 3000)); for (let i = 0; i < p.count; i += st) bottom = Math.min(bottom, v.fromBufferAttribute(p, i).applyMatrix4(m).y); });
  rest.bodyBottom = Number.isFinite(bottom) ? bottom : 0;
  root.userData.wheelRest = rest;
  return rest;
}

// Felgen-Designs: Abdeckung auf der Außenseite der Felge, dreht sich mit dem Rad
function addRimDesign(root, info, design, rimDef) {
  const w = info.w;
  w.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(w.matrixWorld).invert(), v = new THREE.Vector3();
  const all = new THREE.Box3(), alloy = [];
  w.traverse(o => {
    if (!o.isMesh || o.userData.styleAddon) return;
    const p = o.geometry.attributes.position, m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), st = Math.max(1, Math.floor(p.count / 1500));
    const rimMesh = (o.userData.origRim || (Array.isArray(o.material) ? o.material : [o.material])).some(isRim);
    for (let i = 0; i < p.count; i += st) { v.fromBufferAttribute(p, i).applyMatrix4(m); all.expandByPoint(v); if (rimMesh) alloy.push(v.clone()); }
  });
  const size = all.getSize(new THREE.Vector3()), center = all.getCenter(new THREE.Vector3());
  const axis = size.x <= size.y && size.x <= size.z ? 0 : size.y <= size.z ? 1 : 2;           // Achse = kürzeste Ausdehnung (Reifenbreite)
  const outDir = deltaIn(w, root, new THREE.Vector3(info.side, 0, 0)).normalize(), sgn = Math.sign(outDir.getComponent(axis)) || 1;
  const radial = p => { const q = p.clone().sub(center); q.setComponent(axis, 0); return q.length(); };
  const tyreR = Math.max(...[0, 1, 2].filter(i => i !== axis).map(i => size.getComponent(i))) / 2;
  let r = tyreR * .66, face = center.getComponent(axis) + sgn * size.getComponent(axis) * .4;
  if (alloy.length) { r = Math.max(...alloy.map(radial)); face = sgn > 0 ? Math.max(...alloy.map(p => p.getComponent(axis))) : Math.min(...alloy.map(p => p.getComponent(axis))); }
  r = Math.min(r, tyreR * .82);
  const g = new THREE.Group(); g.userData.styleAddon = true; g.userData.rimDesign = true;
  const dir = new THREE.Vector3(); dir.setComponent(axis, sgn);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  g.position.copy(center); g.position.setComponent(axis, face + sgn * r * .012);
  const fin = rimDef.finish || FINISHES.metallic;
  const metal = new THREE.MeshStandardMaterial({ color: rimDef.color ?? 0xc9ced6, roughness: fin.rough ?? .25, metalness: fin.metal ?? .85 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x121417, roughness: .6, metalness: .4 });
  const add = (geo, mat, x = 0, y = 0, z = 0, ry = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.userData.styleAddon = true; g.add(m); return m; };
  const lip = new THREE.TorusGeometry(r * .955, r * .045, 6, 40); lip.rotateX(Math.PI / 2);
  add(lip, metal, 0, r * .01);
  if (design === 1) {
    add(new THREE.CylinderGeometry(r * .93, r * .93, r * .03, 40), metal, 0, -r * .005);
    add(new THREE.CylinderGeometry(r * .2, r * .2, r * .05, 24), dark, 0, r * .015);
  } else {
    const n = design === 2 ? 5 : 10, sw = design === 2 ? r * .2 : r * .085;
    add(new THREE.CylinderGeometry(r * .94, r * .94, r * .02, 40), dark, 0, -r * .03);         // dunkle Felgenschüssel deckt die Serienfelge ab
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; add(new THREE.BoxGeometry(sw, r * .06, r * .8), metal, Math.sin(a) * r * .5, 0, Math.cos(a) * r * .5, a); }
    add(new THREE.CylinderGeometry(r * .24, r * .26, r * .08, 24), metal, 0, r * .01);
    add(new THREE.CylinderGeometry(r * .1, r * .1, r * .09, 16), dark, 0, r * .025);
  }
  w.add(g);
}

// ---------- Bodykit: Frontsplitter, Seitenschweller, Heckdiffusor, Lufthutze ----------
function addBodyKit(root, M, st, rest) {
  const g = new THREE.Group(); g.userData.styleAddon = true;
  const mat = carbon();
  const box = (w, h, d, x, y, z, rx = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = true; m.userData.styleAddon = true; g.add(m); return m; };
  const H = M.box.max.y - M.box.min.y;
  const lowPts = (z0, z1) => M.pts.filter(p => p.z >= z0 && p.z <= z1 && p.y < M.box.min.y + H * .45);
  const minY = list => list.length ? Math.min(...list.map(p => p.y)) : M.box.min.y;
  const halfW = list => list.length ? Math.max(...list.map(p => Math.abs(p.x))) : M.width / 2;
  const front = M.box.min.z, rear = M.box.max.z;
  if (st.splitter) {
    const f = lowPts(front, front + .4), y = Math.max(.06, minY(f) - .012), w = halfW(lowPts(front + .1, front + .45)) * 2 * .9;
    box(w, .025, .34, 0, y, front + .14);
    for (const s of [-1, 1]) box(.02, .07, .16, s * w / 2, y + .03, front + .1);              // Seitenfinnen
  }
  if (st.skirts && rest.length >= 4) {
    const zs = rest.map(r => r.center.z), R = Math.max(...rest.map(r => r.radius));
    const zA = Math.min(...zs) + R * 1.15, zB = Math.max(...zs) - R * 1.15;
    if (zB - zA > .4) {
      const mid = lowPts(zA, zB), y = Math.max(.07, minY(mid) + .02), hw = halfW(lowPts(zA + .2, zB - .2));
      for (const s of [-1, 1]) box(.07, .1, zB - zA, s * (hw - .015), y, (zA + zB) / 2);
    }
  }
  if (st.diffuser) {
    const r = lowPts(rear - .45, rear), y = Math.max(.12, minY(r) - .008), w = halfW(lowPts(rear - .5, rear - .1)) * 2 * .66;
    box(w, .025, .42, 0, y, rear - .2, .12);
    for (let i = 0; i < 5; i++) box(.018, .08, .34, (i - 2) * w / 5, y - .04, rear - .19);
  }
  if (st.scoop) {
    // vordere Haube suchen: Lack-Oberfläche ohne Glas darüber
    let best = null;
    for (let z = front + .55; z < front + M.length * .36; z += .04) {
      const yp = M.paintSurface(0, z), ys = M.surface(0, z);
      const ok = yp !== null && ys !== null && Math.abs(yp - ys) < .01 && yp > M.box.min.y + H * .45;
      if (ok) { if (!best) best = { z0: z, z1: z }; else best.z1 = z; }
      else if (best) break;
    }
    if (best && best.z1 - best.z0 > .3) {
      const zc = (best.z0 + best.z1) / 2, ya = M.paintSurface(0, zc - .18), yb = M.paintSurface(0, zc + .18), yc = M.paintSurface(0, zc);
      const slope = ya !== null && yb !== null ? Math.atan2(yb - ya, .36) : 0;
      const s = box(.5, .09, .44, 0, yc + .035, zc, -slope);
      const intake = new THREE.Mesh(new THREE.BoxGeometry(.4, .05, .02), new THREE.MeshBasicMaterial({ color: 0x050505 }));
      intake.position.set(0, .005, -.225); intake.userData.styleAddon = true; s.add(intake);
    }
  }
  root.add(g);
}

export function applyCarStyle(player, rawStyle = {}) {
  const st = normalizeStyle(rawStyle);
  player.userData.styleRoot = true;
  player.updateMatrixWorld(true);
  const paintFin = st.paint.f !== 'stock' ? FINISHES[st.paint.f] : null, rimFin = st.rim.f !== 'stock' ? FINISHES[st.rim.f] : null;
  const paintDef = { color: st.paint.c ? hexNum(st.paint.c) : null, finish: paintFin, stripe: st.stripe.t ? { t: st.stripe.t, c: hexNum(st.stripe.c) } : 0 };
  const rimDef = { color: st.rim.c ? hexNum(st.rim.c) : null, finish: rimFin };
  const tint = [null, { c: .55, o: .72 }, { c: .3, o: .84 }, { c: .12, o: .94 }][st.tint];
  player.traverse(o => {
    if (!o.isMesh || !o.material || o.userData.styleAddon) return;
    restyle(o, isPaint, paintDef, 'origPaint');
    if (inWheel(o)) restyle(o, isRim, rimDef, 'origRim');       // 'Alloy' gibt es auch an Auspuff/Zierteilen -> nur Räder
    restyle(o, isGlass, tint ? { tint } : {}, 'origGlass');
    restyle(o, isCaliper, st.caliper ? { solid: hexNum(st.caliper) } : {}, 'origCaliper');
  });
  // alte Anbauteile entfernen (auch Felgen-Abdeckungen an den Rädern)
  const old = []; player.traverse(o => { if (o.userData.styleAddon && (o.parent === player || o.userData.rimDesign)) old.push(o); });
  old.forEach(o => o.parent.remove(o));

  // Fahrwerk: Karosserie absenken, Räder bleiben am Boden; Spur, Sturz, Felgengröße am Rad-Pivot
  let drop = 0;
  const body = player.getObjectByName('Body');
  const wheels = []; player.traverse(o => { if (WHEEL_RE.test(o.name)) wheels.push(o); });
  wheels.forEach(w => { const p = w.userData.pivot; if (p) { p.position.copy(p.userData.base); p.quaternion.identity(); p.scale.setScalar(1); } });
  const shift = (o, dy) => {
    if (!o.userData.basePos) o.userData.basePos = o.position.clone();
    o.position.copy(o.userData.basePos);
    if (dy) { o.parent.updateMatrixWorld(true); o.position.add(deltaIn(o.parent, player, new THREE.Vector3(0, dy, 0))); }
  };
  if (body) shift(body, 0);
  player.updateMatrixWorld(true);
  const rest = wheelRest(player, wheels);
  // höchstens so tief, dass die Karosserie 1,5 cm über dem Boden bleibt
  player.userData.maxRide = Math.max(0, Math.floor((rest.bodyBottom - .015) * 100));
  drop = Math.min(st.ride, player.userData.maxRide) / 100;
  if (body) shift(body, -drop);
  player.updateMatrixWorld(true);
  const grow = 1 + st.wheel / 100, camber = THREE.MathUtils.degToRad(st.camber);
  for (const r of rest) {
    const p = ensurePivot(r.w), parent = p.parent;
    parent.updateMatrixWorld(true);
    p.position.copy(p.userData.base).add(deltaIn(parent, player, new THREE.Vector3(r.side * st.track / 100, drop + r.radius * (grow - 1), 0)));
    const ax = deltaIn(parent, player, new THREE.Vector3(0, 0, 1)).normalize();
    p.scale.setScalar(grow);
    if (camber) {
      // Oberkante des Rads nach innen (negativer Sturz). Richtung prüfen: Radachse (lokal x) zeigt nach außen und muss dabei nach unten kippen
      p.quaternion.setFromAxisAngle(ax, r.side * camber);
      p.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(player.matrixWorld).invert();
      const axle = new THREE.Vector3(1, 0, 0).transformDirection(new THREE.Matrix4().multiplyMatrices(inv, r.w.matrixWorld));
      if (axle.x * r.side < 0) axle.negate();
      if (axle.y > 0) p.quaternion.setFromAxisAngle(ax, -r.side * camber);
    }
  }
  player.updateMatrixWorld(true);
  if (st.rimDesign) for (const r of rest) addRimDesign(player, r, st.rimDesign, rimDef);

  // Anbauteile neu setzen
  hideFactoryWing(player, !!st.spoiler);
  const M = bodyMetrics(player);
  if (!M) return;
  if (st.spoiler) addSpoiler(player, M, st.spoiler);
  if (st.neon) addNeon(player, M, st.neon);
  if (st.splitter || st.skirts || st.diffuser || st.scoop) addBodyKit(player, M, st, rest);
}

// ---------- 3D-Garage ----------
export function createGarageStage(scene) {
  const g = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.75, .1, 64), new THREE.MeshStandardMaterial({ color: 0x0c1118, roughness: .35, metalness: .7 }));
  disc.position.y = -.04; disc.receiveShadow = true; g.add(disc);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.68, .045, 8, 96), new THREE.MeshBasicMaterial({ color: 0xd9ff3f }));
  ring.rotation.x = Math.PI / 2; ring.position.y = .02; g.add(ring);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(2.6, .02, 6, 96), new THREE.MeshBasicMaterial({ color: 0x45d5ff, transparent: true, opacity: .6 }));
  inner.rotation.x = Math.PI / 2; inner.position.y = .02; g.add(inner);
  g.visible = false;
  scene.add(g);
  let open = false, angle = .6, blend = 0;
  return {
    get open() { return open; },
    setOpen(v) { open = !!v; },
    // gibt true zurück, wenn die Garage-Kamera aktiv ist (dann übernimmt sie die Kamera)
    update(dt, camera, player) {
      if (!open) { blend = 0; g.visible = false; return false; }
      blend = Math.min(1, blend + dt * 2.2);
      g.visible = blend > .01;
      if (!g.visible) return false;
      g.position.set(player.position.x, 0, player.position.z);
      ring.material.color.setHSL(.2, 1, .45 + Math.sin(performance.now() * .003) * .08);
      angle += dt * .32;
      const e = blend * blend * (3 - 2 * blend);
      const target = new THREE.Vector3(player.position.x + Math.sin(angle) * 8.2, 2.6, player.position.z + Math.cos(angle) * 8.2);
      camera.position.lerp(target, e);
      camera.fov = THREE.MathUtils.lerp(camera.fov, 46, e); camera.updateProjectionMatrix();
      camera.lookAt(player.position.x, .85, player.position.z);
      return e > .02;
    }
  };
}
