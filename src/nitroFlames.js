// NITRO-FLAMMEN aus dem Auspuff.
// Die Auspuffposition wird aus dem Material "Exhaust" des jeweiligen Automodells ermittelt (11 von 12 Autos).
// Ohne Auspuff (Elektroauto, Ersatzmodell) wird ein blauer Plasma-Boost am Heck angezeigt.
// Der Effekt ist ein Kind des Spielerautos und verändert weder Modell, Physik noch Steuerung.
import * as THREE from 'three';

const FIRE = { core: 0xbfd8ff, mid: 0xff8a1e, tip: 0xd2200a, glow: 0xff7a1a };
const PLASMA = { core: 0xffffff, mid: 0x38d8ff, tip: 0x3a3cff, glow: 0x3fb8ff };

function flameMaterial(colors, inner) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: {
      uTime: { value: 0 }, uIntensity: { value: 0 }, uSeed: { value: Math.random() * 10 },
      uCore: { value: new THREE.Color(colors.core) }, uMid: { value: new THREE.Color(colors.mid) }, uTip: { value: new THREE.Color(colors.tip) }
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uTime; uniform float uIntensity; uniform float uSeed; uniform vec3 uCore; uniform vec3 uMid; uniform vec3 uTip; varying vec2 vUv;
      void main(){
        float t = vUv.y;                                   // 0 = Auspuff, 1 = Flammenspitze
        float flick = 0.7 + 0.3 * sin(uTime * 47.0 + vUv.x * 31.0 + uSeed) * sin(uTime * 23.0 + t * 9.0);
        vec3 c = mix(uCore, uMid, smoothstep(0.0, ${inner ? '0.55' : '0.3'}, t));
        c = mix(c, uTip, smoothstep(${inner ? '0.5' : '0.3'}, 0.95, t));
        float a = (1.0 - smoothstep(${inner ? '0.35' : '0.45'}, 1.0, t)) * uIntensity * flick;
        gl_FragColor = vec4(c * a * ${inner ? '2.2' : '1.6'}, a);
      }`
  });
}

function glowTexture() {
  const S = 64, data = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const r = Math.hypot(x - S / 2 + .5, y - S / 2 + .5) / (S / 2);
    const a = Math.max(0, 1 - r) ** 2;
    data.set([255, 255, 255, Math.round(255 * a)], (y * S + x) * 4);
  }
  const tex = new THREE.DataTexture(data, S, S);
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  return tex;
}
let sharedGlow = null;

// Auspuffspitzen im lokalen System der Spieler-Gruppe finden (Heck = +z)
function findExhaustTips(player) {
  player.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(player.matrixWorld).invert();
  const pts = [], v = new THREE.Vector3();
  player.traverse(o => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    if (!mats.some(m => m && /exhaust/i.test(m.name || ''))) return;
    const pos = o.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) pts.push(v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv).clone());
  });
  if (pts.length < 3) return null;
  const maxZ = Math.max(...pts.map(p => p.z));
  // Endrohre = Punktgruppen auf der hintersten Fläche. Rohrränder liegen ~2 cm auseinander, verschiedene Rohre >= ~8 cm.
  const rear = pts.filter(p => p.z >= maxZ - 0.06).sort((a, b) => a.x - b.x);
  const clusters = [];
  for (const p of rear) {
    const last = clusters[clusters.length - 1];
    if (last && p.x - last.maxX < 0.035) { last.pts.push(p); last.maxX = p.x; }
    else clusters.push({ pts: [p], maxX: p.x });
  }
  const tips = clusters
    .map(c => {
      const n = c.pts.length, xs = c.pts.map(p => p.x), ys = c.pts.map(p => p.y);
      const w = Math.max(...xs) - Math.min(...xs);
      return { n, w, pos: new THREE.Vector3((Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2, maxZ + .02), radius: THREE.MathUtils.clamp(w / 2, .045, .14) };
    })
    .filter(t => t.n >= 6 && t.w >= .04)
    .sort((a, b) => b.n - a.n).slice(0, 4)
    .sort((a, b) => a.pos.x - b.pos.x);
  return tips.length ? tips : null;
}

function fallbackTips(player) {
  player.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(player.matrixWorld).invert();
  const box = new THREE.Box3();
  player.traverse(o => { if (o.isMesh) { o.geometry.computeBoundingBox(); box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld).applyMatrix4(inv)); } });
  if (box.isEmpty()) box.set(new THREE.Vector3(-1, 0, -2), new THREE.Vector3(1, 1.3, 2));
  const w = box.max.x - box.min.x;
  const y = box.min.y + (box.max.y - box.min.y) * .3;
  return [-1, 1].map(s => ({ pos: new THREE.Vector3(s * w * .28, y, box.max.z + .02), radius: .11 }));
}

export function attachNitroFlames(player) {
  if (player.userData.nitroFlames) { player.remove(player.userData.nitroFlames); }
  const exhaust = findExhaustTips(player);
  const tips = exhaust || fallbackTips(player);
  const colors = exhaust ? FIRE : PLASMA;
  if (!sharedGlow) sharedGlow = glowTexture();
  // Heck der Karosserie: Flammen sollen mindestens 0,9 m dahinter herausschlagen
  player.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(player.matrixWorld).invert();
  let rearZ = -Infinity;
  player.traverse(o => { if (o.isMesh) { o.geometry.computeBoundingBox(); rearZ = Math.max(rearZ, o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld).applyMatrix4(inv).max.z); } });

  const group = new THREE.Group();
  group.name = 'nitro-flames';
  const materials = [];
  for (const tip of tips) {
    const r = tip.radius;
    const outerGeo = new THREE.ConeGeometry(r * 1.6, 1, 14, 1, true); outerGeo.translate(0, .5, 0); outerGeo.rotateX(Math.PI / 2);
    const innerGeo = new THREE.ConeGeometry(r * .9, 1, 12, 1, true); innerGeo.translate(0, .5, 0); innerGeo.rotateX(Math.PI / 2);
    const outerMat = flameMaterial(colors, false), innerMat = flameMaterial(colors, true);
    const outer = new THREE.Mesh(outerGeo, outerMat), inner = new THREE.Mesh(innerGeo, innerMat);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: sharedGlow, color: colors.glow, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    glow.scale.setScalar(r * 9);
    const pipe = new THREE.Group();
    pipe.position.copy(tip.pos);
    pipe.add(outer, inner, glow);
    const minLen = Number.isFinite(rearZ) ? rearZ - tip.pos.z + .9 : 0;
    pipe.userData = { outer, inner, glow, baseLen: Math.max(exhaust ? 1.25 : 1.0, minLen) };
    [outer, inner, glow].forEach(o => { o.renderOrder = 10; o.frustumCulled = false; });
    group.add(pipe);
    materials.push(outerMat, innerMat);
  }
  // Ein Licht, das Straße und Heck anstrahlt (immer vorhanden, damit beim Einschalten keine Shader neu übersetzt werden)
  const light = new THREE.PointLight(colors.glow, 0, 9, 2);
  light.position.set(0, tips[0].pos.y + .2, tips[0].pos.z + .8);
  // Licht direkt am Auto (nicht in der Flammen-Gruppe): bleibt immer Teil der Szene -> Lichtanzahl ändert sich beim Nitro nie
  if (player.userData.nitroLight) player.remove(player.userData.nitroLight);
  player.add(light); player.userData.nitroLight = light;
  group.userData = { materials, light, level: 0, pipes: group.children.filter(c => c.isGroup) };
  // Gruppe bleibt immer sichtbar (Flammen nur winzig/unsichtbar): Flammen-Shader sind schon übersetzt, wenn Nitro startet
  group.visible = true;
  for (const pipe of group.userData.pipes) { pipe.userData.outer.scale.set(1, 1, .0001); pipe.userData.inner.scale.set(1, 1, .0001); }
  player.add(group);
  player.userData.nitroFlames = group;
  console.log(`Nitro-Flammen: ${tips.length} ${exhaust ? 'Auspuff' : 'Plasma-Düsen (kein Auspuff im Modell)'}`);
  return group;
}

// Jeden Frame aufrufen. active = Nitro wird gerade benutzt.
export function updateNitroFlames(player, active, dt, time) {
  const group = player?.userData?.nitroFlames;
  if (!group) return;
  const u = group.userData;
  u.level = THREE.MathUtils.clamp(u.level + (active ? dt * 9 : -dt * 6), 0, 1);
  if (u.level <= .001) {
    if (u.off) return;                       // schon aus
    u.off = true; u.light.intensity = 0;
    for (const m of u.materials) m.uniforms.uIntensity.value = 0;
    for (const pipe of u.pipes) { pipe.userData.outer.scale.z = .0001; pipe.userData.inner.scale.z = .0001; pipe.userData.glow.material.opacity = 0; }
    return;
  }
  u.off = false;
  for (const m of u.materials) { m.uniforms.uTime.value = time; m.uniforms.uIntensity.value = u.level; }
  for (const pipe of u.pipes) {
    const { outer, inner, glow, baseLen } = pipe.userData;
    const flick = .8 + Math.random() * .45;
    const len = baseLen * u.level * flick;
    outer.scale.set(1 + Math.random() * .15, 1 + Math.random() * .15, len);
    inner.scale.set(1, 1, len * .6);
    glow.material.opacity = .85 * u.level * (.75 + Math.random() * .25);
  }
  u.light.intensity = 6 * u.level * (.8 + Math.random() * .3);
}
