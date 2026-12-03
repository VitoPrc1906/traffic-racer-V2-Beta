// GARAGE: Lackierungen + Felgen (nur am Spielerauto; geteilte Modell-Materialien werden nie verändert, sondern ersetzt)
// und 3D-Garage (Drehscheibe + Kamerafahrt um das Auto).
// Gespeichert: trv_carStyle = { [autoIndex]: { paint, rim } }, trv_customsOwned = { p3: true, r2: true, ... } (gekaufte Lacke/Felgen gelten für alle Autos)
import * as THREE from 'three';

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
    if (!def.color && !def.stripe && !def.tint && !def.solid) return m;   // ORIGINAL
    const c = m.clone();
    if (def.tint) { c.color = m.color.clone().multiplyScalar(def.tint.c); c.transparent = true; c.opacity = Math.max(m.opacity ?? 1, def.tint.o); c.needsUpdate = true; return c; }
    if (def.solid) { c.color = new THREE.Color(def.solid); c.map = null; c.needsUpdate = true; return c; }
    if (!def.color) { if (def.stripe) addStripe(c, o, def.stripe); return c; }
    c.color = new THREE.Color(def.color); c.roughness = def.rough; c.metalness = def.metal;
    if (c.map && def.color) c.map = null;                                // Farbtextur würde die neue Farbe einfärben
    if (def.glow) { c.emissive = new THREE.Color(def.color); c.emissiveIntensity = .9; }
    if (def.stripe) addStripe(c, o, def.stripe);
    c.needsUpdate = true;
    return c;
  });
  o.material = Array.isArray(o.material) ? next : next[0];
}

// Doppelter Rennstreifen in Fahrzeuglängsrichtung, in Objekt-Koordinaten des Lack-Meshes (Breitenachse automatisch ermittelt)
function addStripe(mat, mesh, color) {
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
        float sA = smoothstep(0.018, 0.022, vStripe) * (1.0 - smoothstep(0.098, 0.102, vStripe));
        diffuseColor.rgb = mix(diffuseColor.rgb, uStripeC, sA);`);
  };
  mat.customProgramCacheKey = () => 'stripe' + axis + center.toFixed(3) + W.toFixed(3) + color;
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

export function applyCarStyle(player, style = {}) {
  const paint = PAINTS[style.paint || 0] || PAINTS[0], rim = RIMS[style.rim || 0] || RIMS[0];
  player.userData.styleRoot = true;
  player.updateMatrixWorld(true);
  const stripe = STRIPE_COLORS[style.stripe || 0] || 0;
  const tint = TINT[style.tint || 0], caliper = CALIPER_COLORS[style.caliper || 0] || 0;
  player.traverse(o => {
    if (!o.isMesh || !o.material || o.userData.styleAddon) return;
    restyle(o, isPaint, Object.assign({}, paint, { stripe }), 'origPaint');
    if (inWheel(o)) restyle(o, isRim, rim, 'origRim');       // 'Alloy' gibt es auch an Auspuff/Zierteilen -> nur Räder
    restyle(o, isGlass, tint ? { tint } : {}, 'origGlass');
    restyle(o, isCaliper, caliper ? { solid: caliper } : {}, 'origCaliper');
  });
  // Tieferlegen: nur die Karosserie ("Body"), Räder bleiben am Boden
  const drop = [0, .04, .07][style.lower || 0] || 0;
  const rs = new THREE.Vector3(); player.getWorldScale(rs);
  // Verschiebung um dy (Meter, Spieler-Koordinaten nach oben) im lokalen System des Elternknotens
  const shift = (o, dy) => {
    if (!o.userData.basePos) o.userData.basePos = o.position.clone();
    o.position.copy(o.userData.basePos);
    if (!dy) return;
    o.parent.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(o.parent.matrixWorld).invert();
    const a = new THREE.Vector3(0, 0, 0).applyMatrix4(o.parent.matrixWorld), b = a.clone().add(new THREE.Vector3(0, dy * rs.y, 0));
    o.position.add(b.applyMatrix4(inv).sub(a.applyMatrix4(inv)));
  };
  const body = player.getObjectByName('Body');
  if (body) {
    const wheels = []; body.traverse(o => { if (/^Wheel_/i.test(o.name)) wheels.push(o); });
    wheels.forEach(w => shift(w, 0));                    // erst Grundstellung
    shift(body, -drop);
    body.updateMatrixWorld(true);
    wheels.forEach(w => shift(w, drop));                 // Räder bleiben auf dem Boden
  }
  // Anbauteile neu setzen
  player.children.filter(c => c.userData.styleAddon).forEach(c => player.remove(c));
  hideFactoryWing(player, !!style.spoiler);
  const M = bodyMetrics(player);
  if (!M) return;
  if (style.spoiler) addSpoiler(player, M, style.spoiler);
  if (style.neon) addNeon(player, M, NEON_COLORS[style.neon]);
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
