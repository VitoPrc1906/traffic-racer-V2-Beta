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

const isPaint = m => /^paint/i.test(m?.name || '');
const isRim = m => /^alloy/i.test(m?.name || '');

function restyle(o, test, def, cacheKey) {
  const list = Array.isArray(o.material) ? o.material : [o.material];
  if (!list.some(test)) return;
  o.userData[cacheKey] = o.userData[cacheKey] || list.slice();          // Original-Materialien merken
  const orig = o.userData[cacheKey];
  const next = orig.map(m => {
    if (!test(m)) return m;
    if (!def.color) return m;                                            // ORIGINAL
    const c = m.clone();
    c.color = new THREE.Color(def.color); c.roughness = def.rough; c.metalness = def.metal;
    if (c.map && def.color) c.map = null;                                // Farbtextur würde die neue Farbe einfärben
    if (def.glow) { c.emissive = new THREE.Color(def.color); c.emissiveIntensity = .9; }
    c.needsUpdate = true;
    return c;
  });
  o.material = Array.isArray(o.material) ? next : next[0];
}

export function applyCarStyle(player, style = {}) {
  const paint = PAINTS[style.paint || 0] || PAINTS[0], rim = RIMS[style.rim || 0] || RIMS[0];
  player.traverse(o => {
    if (!o.isMesh || !o.material) return;
    restyle(o, isPaint, paint, 'origPaint');
    restyle(o, isRim, rim, 'origRim');
  });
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
