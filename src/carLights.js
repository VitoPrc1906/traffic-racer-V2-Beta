// FAHRZEUG-BELEUCHTUNG: leuchtende Scheinwerfer, Rücklichter, Bremslichter und Blinker als Leucht-Sprites.
// Keine echten Lichtquellen -> keine Shader-Neuübersetzung, auf dem Handy günstig.
// Positionen kommen aus den Lampen-Materialien des Modells (LED/Lens = vorne, LED_Red/Lamp_RedDark = hinten);
// fehlen sie, werden die Ecken der Karosserie benutzt.
import * as THREE from 'three';

const FRONT = /^(LED|Lens|Projector)$/i, REAR = /^(LED_Red|Lamp_RedDark|Lens_Red)$/i;
let glowTex = null;
function glowTexture() {
  const S = 64, data = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = (x + .5) / S * 2 - 1, dy = (y + .5) / S * 2 - 1, r = Math.min(1, Math.hypot(dx, dy));
    const a = Math.pow(1 - r, 2.2), k = (y * S + x) * 4;
    data[k] = data[k + 1] = data[k + 2] = 255; data[k + 3] = Math.round(a * 255);
  }
  const t = new THREE.DataTexture(data, S, S); t.needsUpdate = true; t.magFilter = t.minFilter = THREE.LinearFilter;
  return t;
}
function sprite(color, size) {
  if (!glowTex) glowTex = glowTexture();
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  s.scale.setScalar(size); s.visible = false; s.renderOrder = 9;
  return s;
}

// Lampen-Positionen im lokalen Raum von root
function measure(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const box = new THREE.Box3(), tmp = new THREE.Box3(), front = new THREE.Box3(), rear = new THREE.Box3();
  root.traverse(o => {
    if (!o.isMesh || !o.geometry || o.userData.carLight) return;
    for (let q = o.parent; q && q !== root; q = q.parent) if (q.name === 'nitro-flames') return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    tmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).applyMatrix4(inv);
    box.union(tmp);
    for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
      if (FRONT.test(m?.name || '')) front.union(tmp);
      if (REAR.test(m?.name || '')) rear.union(tmp);
    }
  });
  if (box.isEmpty()) box.set(new THREE.Vector3(-1, 0, -2), new THREE.Vector3(1, 1.3, 2));
  const size = box.getSize(new THREE.Vector3());
  // Längsachse = längere horizontale Achse; Front = Seite mit den weißen Lampen
  const alongZ = size.z >= size.x;
  const ax = alongZ ? 'z' : 'x', side = alongZ ? 'x' : 'z';
  const mid = (box.min[ax] + box.max[ax]) / 2;
  let frontSign;
  if (!front.isEmpty() && !rear.isEmpty()) frontSign = Math.sign(front.getCenter(new THREE.Vector3())[ax] - rear.getCenter(new THREE.Vector3())[ax]) || 1;
  else if (!front.isEmpty()) frontSign = Math.sign(front.getCenter(new THREE.Vector3())[ax] - mid) || 1;
  else frontSign = 1;
  const endF = frontSign > 0 ? box.max[ax] : box.min[ax], endR = frontSign > 0 ? box.min[ax] : box.max[ax];
  const halfW = size[side] / 2, cSide = (box.min[side] + box.max[side]) / 2;
  const lampY = (b, fb) => b.isEmpty() ? fb : b.getCenter(new THREE.Vector3()).y;
  const lampW = (b) => b.isEmpty() ? halfW * .72 : Math.min(halfW * .9, Math.max(halfW * .45, (b.max[side] - b.min[side]) / 2 * .85));
  const yF = lampY(front, box.min.y + size.y * .42), yR = lampY(rear, box.min.y + size.y * .5);
  const wF = lampW(front), wR = lampW(rear);
  const P = (along, s, y) => { const v = new THREE.Vector3(); v[ax] = along; v[side] = cSide + s; v.y = y; return v; };
  const out = .06 * frontSign;
  return {
    head: [P(endF + out, -wF, yF), P(endF + out, wF, yF)],
    tail: [P(endR - out, -wR, yR), P(endR - out, wR, yR)],
    sideAxis: side, frontSign, scale: Math.max(size.x, size.z) / 4.4
  };
}

export function attachCarLights(root) {
  if (root.userData.carLights) { root.remove(root.userData.carLights); }
  const m = measure(root);
  const g = new THREE.Group(); g.name = 'car-lights';
  // Sprite-Größen in Weltmetern; root kann skaliert sein -> durch die Weltskala teilen
  const ws = new THREE.Vector3(); root.getWorldScale(ws); const inv = 1 / (ws.x || 1);
  const mk = (pos, color, size, kind, sgn) => { const s = sprite(color, size * inv); s.position.copy(pos); s.userData = { kind, sgn, carLight: true }; g.add(s); return s; };
  const head = m.head.map((p, i) => mk(p, 0xfff3d6, 1.9, 'head', i ? 1 : -1));
  const tail = m.tail.map((p, i) => mk(p, 0xff2416, 1.25, 'tail', i ? 1 : -1));
  const blink = m.tail.map((p, i) => { const q = p.clone(); q[m.sideAxis] += (i ? 1 : -1) * .12 * inv; q.y += .05 * inv; return mk(q, 0xffa21a, 1.1, 'blink', i ? 1 : -1); })
    .concat(m.head.map((p, i) => { const q = p.clone(); q[m.sideAxis] += (i ? 1 : -1) * .1 * inv; return mk(q, 0xffa21a, .9, 'blink', i ? 1 : -1); }));
  g.traverse(o => { o.userData.carLight = true; });
  g.userData = { head, tail, blink, sideAxis: m.sideAxis, frontSign: m.frontSign };
  root.add(g);
  root.userData.carLights = g;
  return g;
}

// Welche Seite (Welt-x, -1 = links / +1 = rechts) hat ein Blinker? Hängt von der Drehung des Autos ab.
const _v = new THREE.Vector3(), _c = new THREE.Vector3(), _f = new THREE.Vector3();
function worldSide(root, s) { root.getWorldPosition(_c); s.getWorldPosition(_v); return Math.sign(_v.x - _c.x); }

// st: { lights (Nacht/Regen), brake (0..1), blink (-1 links, 0 aus, +1 rechts), time, calm }
export function updateCarLights(root, st) {
  const g = root?.userData?.carLights; if (!g) return;
  const u = g.userData, lights = !!st.lights, brake = st.brake || 0;
  // Scheinwerfer-Punkte nur zeigen, wenn die Front zur Kamera (+z) zeigt (Gegenverkehr); von hinten sieht man nur den Lichtkegel
  _f.set(0, 0, 0); _f[u.sideAxis === 'x' ? 'z' : 'x'] = u.frontSign; _f.transformDirection(root.matrixWorld);
  const headOn = lights && _f.z > .3;
  for (const s of u.head) { s.visible = headOn; if (headOn) s.material.opacity = .95; }
  const tailOn = lights ? .55 + brake * .45 : brake * .9;
  for (const s of u.tail) { s.visible = tailOn > .01; s.material.opacity = tailOn; s.scale.setScalar(s.userData.base ??= s.scale.x); if (brake > .01) s.scale.setScalar(s.userData.base * (1 + brake * .35)); }
  const want = st.blink || 0;
  if (want !== u.blinkDir) {   // Seiten nur beim Wechsel neu bestimmen
    u.blinkDir = want;
    for (const s of u.blink) s.userData.on = want !== 0 && worldSide(root, s) === want;
  }
  const phase = want !== 0 && (st.calm ? true : Math.floor(st.time * 2.6) % 2 === 0);
  for (const s of u.blink) { const on = s.userData.on && phase; s.visible = on; if (on) s.material.opacity = st.calm ? .7 : 1; }
}
