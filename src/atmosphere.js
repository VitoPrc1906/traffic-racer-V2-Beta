// TAGESZEIT & WETTER: Tag / Nacht / Regen / Sturm (Nacht + Regen + Blitze).
// Setzt NACH applyMap() auf die Werte der Karte auf (Basiswerte werden jedes Mal neu gemerkt), verändert also keine Karte.
// Rein optisch/akustisch: Fahrphysik und Steuerung bleiben unverändert.
import * as THREE from 'three';

export const WEATHERS = {
  day:   { name: '☀ TAG',    night: false, rain: false, storm: false },
  night: { name: '🌙 NACHT', night: true,  rain: false, storm: false },
  rain:  { name: '🌧 REGEN', night: false, rain: true,  storm: false },
  storm: { name: '⛈ STURM',  night: true,  rain: true,  storm: true }
};
const LIGHT_MATS = /^(LED|Lens|Projector|Lamp_Amber)$/i, TAIL_MATS = /^(LED_Red|Lamp_RedDark)$/i;
const NEON_MAP = 1;   // Neon City ist schon Nacht

export function createAtmosphere({ scene, renderer, sun, hemi, asphalt, camera, sound }) {
  let weather = 'day', mapIndex = 0, base = null;
  const lit = new Map();               // Material -> ursprüngliche Emission (zum Zurücksetzen)

  // Scheinwerfer des Spielers: Licht existiert immer (Intensität 0 am Tag) -> kein Shader-Neuübersetzen beim Umschalten
  const head = new THREE.SpotLight(0xfff2d8, 0, 70, .42, .55, 1.3);
  const headTarget = new THREE.Object3D();
  head.target = headTarget;
  scene.add(head, headTarget);

  // Regen: Linien in einer Box um die Kamera
  // Handy: halb so viele Regentropfen (werden jedes Bild auf dem Prozessor bewegt)
  const N = (typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches) ? 1300 : 2600, pos = new Float32Array(N * 6), seeds = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { seeds[i * 3] = (Math.random() - .5) * 60; seeds[i * 3 + 1] = Math.random() * 26; seeds[i * 3 + 2] = -90 + Math.random() * 110; }
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0xb8c8da, transparent: true, opacity: .38, depthWrite: false, fog: true }));
  rain.frustumCulled = false; rain.visible = false; scene.add(rain);
  let flash = 0, nextFlash = 8, thunderAt = -1, calm = false, skyScan = 0;
  // HIMMEL: Shader-Himmel der Welten (uTop/uMid/uHorizon) je nach Wetter abdunkeln
  const skyMats = new Set();
  function findSky() { scene.traverse(o => { const u = o.material?.uniforms; if (u?.uTop && u?.uHorizon && !skyMats.has(o.material)) { const m = o.material; m.userData.skyBase = {}; for (const k of ['uTop', 'uMid', 'uHorizon', 'uSun', 'uGlow']) if (u[k]?.value?.isColor) m.userData.skyBase[k] = u[k].value.clone(); skyMats.add(m); } }); }
  const SKY = {
    night: { uTop: 0x03050c, uMid: 0x080d1c, uHorizon: 0x1b2236, uSun: 0x9aa6c8, uGlow: 0x1a2440, k: .9 },
    storm: { uTop: 0x0a0d13, uMid: 0x141a24, uHorizon: 0x262d38, uSun: 0x303844, uGlow: 0x151a22, k: .95 },
    rain:  { uTop: 0x6c7682, uMid: 0x8a939e, uHorizon: 0xa7aeb6, uSun: 0xb9c0c8, uGlow: 0x8a929c, k: .75 }
  };
  function shadeSky(lightning = 0) {
    const w = WEATHERS[weather], t = mapIndex === NEON_MAP ? null : w.storm ? SKY.storm : w.night ? SKY.night : w.rain ? SKY.rain : null;
    for (const m of skyMats) {
      const b = m.userData.skyBase;
      for (const k in b) {
        const c = m.uniforms[k].value.copy(b[k]);
        if (t) c.lerp(new THREE.Color(t[k]), t.k);
        if (lightning) c.lerp(new THREE.Color(0xc9d4ff), lightning * .55);
      }
    }
  }

  const lightsOn = () => { const w = WEATHERS[weather]; return w.night || w.rain || mapIndex === NEON_MAP; };
  function captureBase() {
    base = {
      bg: scene.background?.isColor ? scene.background.clone() : null,
      fogColor: scene.fog.color.clone(), near: scene.fog.near, far: scene.fog.far,
      exposure: renderer.toneMappingExposure, sunI: sun.intensity, sunC: sun.color.clone(), hemiI: hemi.intensity,
      road: asphalt.color.clone(), roadR: asphalt.roughness, roadM: asphalt.metalness
    };
  }

  function apply() {
    if (!base) return;
    const w = WEATHERS[weather], night = w.night && mapIndex !== NEON_MAP, rainy = w.rain;
    const fog = base.fogColor.clone(), bg = base.bg ? base.bg.clone() : null;
    let exposure = base.exposure, sunI = base.sunI, hemiI = base.hemiI, near = base.near, far = base.far;
    if (night) {
      fog.multiplyScalar(.08).lerp(new THREE.Color(0x060a14), .7); bg?.copy(fog);
      exposure *= .72; sunI *= .2; hemiI *= .42;   /* heller als früher: Autos und Straße bleiben erkennbar */
      sun.color.setHex(0x9fb6ff);
    } else sun.color.copy(base.sunC);
    if (rainy) {
      const grey = new THREE.Color(night ? 0x0c1016 : 0x7d8792);
      fog.lerp(grey, .65); bg?.lerp(grey, .65);
      near = Math.min(near, 60); far = Math.min(far, 400);
      sunI *= .45; hemiI *= .8;
      asphalt.color.copy(base.road).multiplyScalar(.8); asphalt.roughness = .45; asphalt.metalness = .12;   /* nass, aber nicht schwarz */
    } else { asphalt.color.copy(base.road); asphalt.roughness = base.roadR; asphalt.metalness = base.roadM; }
    scene.fog.color.copy(fog); scene.fog.near = near; scene.fog.far = far;
    if (bg) scene.background = bg;
    renderer.toneMappingExposure = exposure; sun.intensity = sunI; hemi.intensity = hemiI;
    base.cur = { hemiI, sunI, bg: bg?.clone() };
    rain.visible = rainy;
    findSky(); shadeSky();
    head.intensity = night || mapIndex === NEON_MAP ? 160 : rainy ? 45 : 0;
    sound?.setRain?.(rainy ? (w.storm ? 1 : .7) : 0);
    // Autolichter: bei Nacht/Regen alle LED- und Rücklicht-Materialien leuchten lassen
    if (!lightsOn()) objectsRelit();
  }

  function lightCars(objects) {
    if (!lightsOn()) return;
    for (const root of objects) {
      if (!root || root.userData.__litWeather === weather) continue;
      root.userData.__litWeather = weather;
      root.traverse(o => {
        if (!o.isMesh || !o.material) return;
        for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          if (!m?.emissive || lit.has(m)) continue;
          if (LIGHT_MATS.test(m.name)) { lit.set(m, { c: m.emissive.clone(), i: m.emissiveIntensity }); m.emissive.setHex(0xfff4dc); m.emissiveIntensity = 3.2; }
          else if (TAIL_MATS.test(m.name)) { lit.set(m, { c: m.emissive.clone(), i: m.emissiveIntensity }); m.emissive.setHex(0xff1a10); m.emissiveIntensity = 2.6; }
        }
      });
    }
  }

  return {
    get weather() { return weather; },
    get lightsOn() { return lightsOn(); },
    setCalm(b) { calm = !!b; },
    setWeather(w) { if (!WEATHERS[w]) return; weather = w; objectsRelit(); apply(); },
    reapply(index) { mapIndex = index; objectsRelit(); captureBase(); apply(); },
    update(dt, { move, player, cars, time }) {
      const w = WEATHERS[weather];
      lightCars(cars);
      if (--skyScan <= 0) { skyScan = 45; const n = skyMats.size; findSky(); if (skyMats.size !== n) shadeSky(); }   // Welten laden nach
      // Scheinwerfer folgen dem Spieler
      head.position.set(player.position.x, 1.1, player.position.z - 1.6);
      headTarget.position.set(player.position.x, 0, player.position.z - 30);
      if (rain.visible) {
        const cx = camera.position.x, fall = 30 * dt, drift = move * .9;
        for (let i = 0; i < N; i++) {
          let y = seeds[i * 3 + 1] - fall, z = seeds[i * 3 + 2] + drift;
          if (y < 0) y += 26; if (z > 20) z -= 110;
          seeds[i * 3 + 1] = y; seeds[i * 3 + 2] = z;
          const x = cx + seeds[i * 3], k = i * 6;
          pos[k] = x; pos[k + 1] = y; pos[k + 2] = z;
          pos[k + 3] = x; pos[k + 4] = y + .9; pos[k + 5] = z - .35 - move * 2;   // Schlieren werden mit Tempo länger
        }
        rainGeo.attributes.position.needsUpdate = true;
      }
      // Blitze + Donner bei Sturm
      if (w.storm && base?.cur) {
        nextFlash -= dt;
        if (nextFlash <= 0) { nextFlash = 7 + Math.random() * 10; flash = calm ? 0 : 1; thunderAt = time + .5 + Math.random() * 1.8; }
        if (thunderAt > 0 && time >= thunderAt) { thunderAt = -1; if (!calm) sound?.thunder?.(); }
        if (flash > 0) {
          // Doppelblitz mit weichem Abklingen statt hartem An/Aus
          flash = Math.max(0, flash - dt * 2.6);
          const f = flash > .78 ? (flash - .78) / .22 : flash > .45 && flash < .62 ? .6 : flash < .45 ? flash * .5 : 0;
          hemi.intensity = base.cur.hemiI + f * 2.6;
          sun.intensity = base.cur.sunI + f * 1.4;
          shadeSky(f);
          if (base.cur.bg) scene.background = f > .05 ? base.cur.bg.clone().lerp(new THREE.Color(0x6a7590), f) : base.cur.bg;
          if (flash === 0) { hemi.intensity = base.cur.hemiI; sun.intensity = base.cur.sunI; shadeSky(); }
        }
      }
    }
  };
  function objectsRelit() { for (const [m, e] of lit) { m.emissive.copy(e.c); m.emissiveIntensity = e.i; } lit.clear(); scene.traverse(o => { if (o.userData) delete o.userData.__litWeather; }); }
}
