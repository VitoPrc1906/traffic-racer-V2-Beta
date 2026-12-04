// POLIZEI-SYSTEM „Pursuit“
// Fahndungsstufe (1–5 Sterne) steigt durch riskantes Fahren. Streifenwagen jagen von hinten, keilen ein,
// ab 3 Sternen Straßensperren mit Nagelbändern, ab 4 Sternen Hubschrauber. Festnahme (BUSTED) beendet das Rennen
// ohne Strafe. Entkommen bringt Credits. Fahrphysik und Steuerung des Spielers werden nicht verändert.
//
// Koordinaten wie im Spiel: Spieler fest bei z = 5, Welt läuft mit +move auf ihn zu, Spuren x = -4.8 / 0 / 4.8.
import * as THREE from 'three';
import { audioOutput } from './sound.js';

const LANES = [-4.8, 0, 4.8];
const STAR_HEAT = [10, 30, 55, 80, 100];          // Hitze ab der 1..5 Sterne gelten
const BUST_TIME = 3.2;                            // Sekunden Einkeilen bis zur Festnahme (bei 1 Stern noch länger)
const SPEED_K = 1.8;                              // gleiche Relativ-Umrechnung wie der Verkehr in main.js
const POLICE_CAR_INDEX = 9;                       // SUPER SALOON als Streifenwagen

function makeGlowTexture() {
  const S = 64, data = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const r = Math.hypot(x - S / 2 + .5, y - S / 2 + .5) / (S / 2);
    data.set([255, 255, 255, Math.round(255 * Math.max(0, 1 - r) ** 2)], (y * S + x) * 4);
  }
  const t = new THREE.DataTexture(data, S, S); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

// ---------- Sirene (Web Audio, keine Datei) ----------
function createSiren(isMuted) {
  let ctx = null, osc = null, osc2 = null, gain = null, filter = null;
  function ensure() {
    if (ctx) return;
    const out = audioOutput();               // gemeinsamer Audio-Ausgang (ein Stumm-Schalter für alles)
    if (!out) return;
    ctx = out.ctx;
    gain = ctx.createGain(); gain.gain.value = 0;
    filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 2600;
    osc = ctx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = 700;
    osc2 = ctx.createOscillator(); osc2.type = 'square'; osc2.frequency.value = 702;
    const g2 = ctx.createGain(); g2.gain.value = .35;
    osc.connect(filter); osc2.connect(g2); g2.connect(filter); filter.connect(gain); gain.connect(out.destination);
    osc.start(); osc2.start();
  }
  return {
    unlock() { ensure(); if (ctx && ctx.state === 'suspended') ctx.resume(); },
    // level 0..1 (Nähe), stars für Klangart, time in s
    update(level, stars, time) {
      if (!ctx) return;
      const vol = isMuted() ? 0 : Math.min(.16, level * .16);
      gain.gain.setTargetAtTime(vol, ctx.currentTime, .08);
      // Wail (langsam auf/ab) – ab 4 Sternen Yelp (schnell)
      const rate = stars >= 4 ? 4.2 : 0.38;
      const ph = (Math.sin(time * Math.PI * 2 * rate) + 1) / 2;
      const f = 620 + ph * (stars >= 4 ? 600 : 760);
      osc.frequency.setTargetAtTime(f, ctx.currentTime, .02);
      osc2.frequency.setTargetAtTime(f * 1.004, ctx.currentTime, .02);
    },
    silence() { if (ctx) gain.gain.setTargetAtTime(0, ctx.currentTime, .05); },
    suspend() {}
  };
}

// ---------- HUD (nur im Browser) ----------
function hudRefs() {
  if (typeof document === 'undefined') return null;
  const q = id => document.getElementById(id);
  return { radar: q('copRadar'), wanted: q('wanted'), stars: q('wantedStars'), bust: q('bustbar'), escape: q('escapebar'), flash: q('policeFlash'), toast: q('toast') };
}

export function createPoliceSystem({ scene, loadCarModel, message, onReward, isMuted, spinWheels, onEvent, trafficK = SPEED_K }) {
  // Straßentempo R = velocity - K * (velocity - v)  ->  gleiches R wie das Verkehrsauto
  const copVFor = (tv, velocity) => velocity - trafficK * (velocity - tv) / SPEED_K;
  const glowTex = makeGlowTexture();
  const siren = createSiren(isMuted);
  const hud = hudRefs();

  // Zweifarbige Lackierung (unten weiß, oben schwarz) – Material einmal, für alle Streifenwagen
  let paintMat = null;
  function policePaint(source) {
    if (paintMat) return paintMat;
    paintMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .32, metalness: .45 });
    paintMat.onBeforeCompile = sh => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vWY;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWY = (modelMatrix * vec4(transformed, 1.0)).y;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vWY;')
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(vec3(0.92), vec3(0.012), step(0.66, vWY));');
    };
    return paintMat;
  }

  // Hubschrauber (prozedural) + Suchscheinwerfer (Licht existiert immer -> keine Shader-Neuübersetzung)
  const heli = new THREE.Group();
  {
    const dark = new THREE.MeshStandardMaterial({ color: 0x1b1f27, roughness: .5, metalness: .4 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.6, 16, 12), dark); body.scale.set(1, .85, 1.9); heli.add(body);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(.18, .32, 6, 8), dark); tail.rotation.x = Math.PI / 2; tail.position.set(0, .3, 4.2); heli.add(tail);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.4, .9), dark); fin.position.set(0, .9, 7); heli.add(fin);
    const glass = new THREE.Mesh(new THREE.SphereGeometry(1.2, 12, 10), new THREE.MeshStandardMaterial({ color: 0x0b1622, roughness: .1, metalness: .6 }));
    glass.scale.set(1, .7, 1.1); glass.position.set(0, .25, -1.6); heli.add(glass);
    for (const x of [-.9, .9]) { const skid = new THREE.Mesh(new THREE.BoxGeometry(.1, .1, 3.4), dark); skid.position.set(x, -1.55, 0); heli.add(skid); }
    const rotor = new THREE.Group(); rotor.position.y = 1.55;
    for (let i = 0; i < 2; i++) { const blade = new THREE.Mesh(new THREE.BoxGeometry(11, .05, .35), dark); blade.rotation.y = i * Math.PI / 2; rotor.add(blade); }
    heli.add(rotor); heli.userData.rotor = rotor;

    for (const [c, x] of [[0xff2020, -1], [0x2050ff, 1]]) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: c, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.setScalar(2.2); s.position.set(x * 1.3, -.6, 0); heli.add(s); }
  }
  heli.visible = false;
  scene.add(heli);
  // Lichtkegel: Spitze am Hubschrauber, Basis am Boden (Kegel mit Höhe 1, wird gestreckt)
  const beamGeo = new THREE.ConeGeometry(.16, 1, 24, 1, true); beamGeo.translate(0, -.5, 0);   // Spitze bei y=0, Basis bei y=-1
  const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: 0xdfe8ff, transparent: true, opacity: .07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.visible = false; beam.frustumCulled = false;
  scene.add(beam);
  const spot = new THREE.SpotLight(0xe6eeff, 0, 80, .22, .5, 1.2);
  const spotTarget = new THREE.Object3D(); scene.add(spotTarget); spot.target = spotTarget;
  scene.add(spot);

  let cops = [], blocks = [], loading = 0, gen = 0;
  let camFocus = 0, engaged = false, heat = 0, pursuitStars = 0, bust = 0, escape = 0, spawnCd = 0, blockCd = 0, heliLevel = 0, lastStars = 0, sirenLevel = 0;

  const starsFromHeat = () => STAR_HEAT.filter(h => heat >= h).length;
  const stars = () => Math.max(starsFromHeat(), pursuitStars);

  function addLightbar(group, roofY, len) {
    const bar = new THREE.Group(); bar.position.set(0, roofY + .07, len * .02);
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.15, .12, .28), new THREE.MeshStandardMaterial({ color: 0x111111, roughness: .4 })); bar.add(base);
    const red = new THREE.MeshBasicMaterial({ color: 0xff1a1a }), blue = new THREE.MeshBasicMaterial({ color: 0x1a4dff });
    const rl = new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .26), red); rl.position.x = -.3; bar.add(rl);
    const bl = new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .26), blue); bl.position.x = .3; bar.add(bl);
    const rg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff2020, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    const bg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0x2a5cff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    rg.position.set(-.35, .1, 0); bg.position.set(.35, .1, 0); rg.scale.setScalar(3); bg.scale.setScalar(3);
    bar.add(rg, bg);
    group.add(bar);
    group.userData.lights = { red, blue, rg, bg, phase: Math.random() * 6 };
  }

  let interMat = null;
  const interceptorPaint = () => interMat || (interMat = new THREE.MeshStandardMaterial({ color: 0x07080c, roughness: .22, metalness: .75 }));
  async function makeCopCar(variant = 'police') {
    const model = await loadCarModel(POLICE_CAR_INDEX);
    const g = new THREE.Group();
    g.add(model);
    g.userData.rollingWheels = model.userData.rollingWheels || [];
    model.traverse(o => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const paint = m => variant === 'interceptor' ? interceptorPaint() : policePaint(m);
      if (mats.some(m => /^paint/i.test(m?.name || ''))) o.material = Array.isArray(o.material) ? o.material.map(m => /^paint/i.test(m.name) ? paint(m) : m) : paint(o.material);
    });
    const box = new THREE.Box3().setFromObject(g);
    addLightbar(g, box.max.y, box.max.z - box.min.z);
    return g;
  }

  async function spawnChaser(playerLaneX) {
    loading++;
    const myGen = gen;
    try {
      const g = await makeCopCar();
      if (!active || myGen !== gen) return;
      const free = LANES.filter(l => !cops.some(c => Math.abs(c.userData.lane - l) < .5 && c.position.z > 20));
      const lane = (free.length ? free : LANES)[Math.floor(Math.random() * (free.length || 3))];
      g.position.set(lane, 0, 34 + Math.random() * 20);
      g.userData = { ...g.userData, kind: 'chaser', lane, targetLane: lane, v: 0, mode: 'chase', tailTime: 0, aiTimer: 1, passed: false };
      scene.add(g); cops.push(g);
    } catch (e) { console.error('Streifenwagen konnte nicht geladen werden', e); }
    finally { loading--; }
  }

  // INTERCEPTOR (ab 5 Sternen): kündigt Rammangriffe an (Spur blinkt), stößt dann in dieser Spur nach vorne.
  // Treffer = kein Unfall, aber großer Sprung im BUSTED-Balken. Ausweichen bringt Credits.
  let interCd = 6;
  async function spawnInterceptor() {
    loading++;
    const myGen = gen;
    try {
      const g = await makeCopCar('interceptor');
      if (!active || myGen !== gen) return;
      g.position.set(LANES[Math.floor(Math.random() * 3)], 0, 60);
      g.userData = { ...g.userData, kind: 'interceptor', lane: g.position.x, targetLane: g.position.x, v: 0, mode: 'stalk', timer: 0, rams: 0 };
      scene.add(g); cops.push(g);
      message?.('⚠ INTERCEPTOR IM ANMARSCH!'); onEvent?.('interceptor');
    } catch (e) { console.error('Interceptor konnte nicht geladen werden', e); }
    finally { loading--; }
  }
  function interceptorAI(c, u, dt, playerLane, velocity, cruise) {
    const PZ = 5;
    u.timer += dt;
    if (u.mode === 'stalk') {
      u.targetLane = playerLane;
      const err = c.position.z - (PZ + 9);
      u.v = THREE.MathUtils.clamp(velocity + THREE.MathUtils.clamp(err * 4, -70, 110), 0, cruise * 1.35);
      if (Math.abs(err) < 2.5 && u.timer > 1.5 && Math.abs(u.lane - playerLane) < .4) { u.mode = 'warn'; u.timer = 0; u.ramLane = playerLane; message?.('⚠ RAMMANGRIFF – WECHSLE DIE SPUR!'); onEvent?.('ram'); }
    } else if (u.mode === 'warn') {
      u.targetLane = u.ramLane;
      u.v = velocity - 6;                                  // holt kurz Schwung
      if (u.timer > 1.1) { u.mode = 'ram'; u.timer = 0; }
    } else if (u.mode === 'ram') {
      u.targetLane = u.ramLane;
      u.v = velocity + 80;
      if (c.position.z < PZ - 7) {                         // vorbei ohne Treffer
        if (!u.hit) onReward?.(400, 'INTERCEPTOR AUSGEWICHEN +400');
        u.mode = 'recover'; u.timer = 0; u.hit = false; u.rams++;
      }
    } else if (u.mode === 'recover') {
      u.v = Math.max(0, velocity - 70);
      if (c.position.z > PZ + 14) { if (u.rams >= 3) u.mode = 'fallback'; else { u.mode = 'stalk'; u.timer = 0; } }
    }
  }

  async function spawnRoadblock() {
    const gap = Math.floor(Math.random() * 3);
    const z = -240;
    const withSpikes = Math.random() < .5;
    const group = { z, gap, cars: [], strip: null, passed: false };
    blocks.push(group);
    loading++;
    const myGen = gen;
    try {
      for (let i = 0; i < 3; i++) {
        if (i === gap) continue;
        const g = await makeCopCar();
        if (!active || myGen !== gen || !blocks.includes(group)) return;
        g.rotation.y = (i < gap ? 1 : -1) * 1.15;
        g.position.set(LANES[i], 0, group.z);
        g.userData = { ...g.userData, kind: 'block', lane: LANES[i] };
        scene.add(g); group.cars.push(g);
      }
      // Nagelband in der Lücke (nur bei jeder zweiten Sperre)
      if (!withSpikes) return;
      const strip = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(4.2, .06, .5), new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: .7 }));
      base.position.y = .04; strip.add(base);
      const spikes = new THREE.InstancedMesh(new THREE.ConeGeometry(.05, .22, 5), new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: .9, roughness: .3 }), 28);
      const m = new THREE.Matrix4();
      for (let k = 0; k < 28; k++) spikes.setMatrixAt(k, m.makeTranslation(-2 + (k % 14) * .3, .17, (k < 14 ? -.12 : .12)));
      strip.add(spikes);
      strip.position.set(LANES[gap], 0, group.z + 6);
      scene.add(strip); group.strip = strip;
    } catch (e) { console.error('Straßensperre konnte nicht geladen werden', e); }
    finally { loading--; }
    onEvent?.('roadblock');
    message?.(withSpikes ? '⚠ STRASSENSPERRE + NAGELBAND – SPRING!' : '⚠ STRASSENSPERRE VORAUS – NIMM DIE LÜCKE!');
  }

  function removeCop(c) { scene.remove(c); }
  function clearAll() {
    cops.forEach(removeCop); cops = [];
    blocks.forEach(b => { b.cars.forEach(removeCop); if (b.strip) scene.remove(b.strip); }); blocks = [];
  }

  let active = false;
  function reset() {
    clearAll();
    gen++; interCd = 6;
    engaged = false; heat = 0; pursuitStars = 0; bust = 0; escape = 0; spawnCd = 2; blockCd = 18; heliLevel = 0; lastStars = 0; sirenLevel = 0;
    active = true;
    siren.unlock();
    camFocus = 0; heli.visible = false; spot.intensity = 0; beam.visible = false;
    renderHud(0);
  }

  // Ereignisse aus dem Spiel (Labels von awardCredits)
  function notify(label) {
    if (!active) return;
    if (label.startsWith('NEAR MISS')) heat += 5 * calmK;
    else if (label.startsWith('AIR PASS')) heat += 6 * calmK;
    else if (label.startsWith('OVERTAKE')) heat += 1.2 * calmK;
  }

  // Radar: Cops hinter dem Spieler, die (noch) nicht im Bild sind
  const radarSlots = [];
  if (hud?.radar) for (let i = 0; i < 3; i++) { const e = document.createElement('i'); hud.radar.appendChild(e); radarSlots.push(e); }
  const tmpV = new THREE.Vector3();
  function renderRadar(camera) {
    if (!radarSlots.length) return;
    for (let i = 0; i < 3; i++) {
      let best = Infinity;
      for (const c of cops) if (c.userData.mode !== 'fallback' && Math.abs(c.userData.lane - LANES[i]) < 2.4) { const d = c.position.z - 5; if (d > 9 && d < best) best = d; }
      const el = radarSlots[i];
      if (best < 140) {
        el.style.opacity = String(THREE.MathUtils.clamp(1.25 - best / 120, .35, 1));
        el.textContent = '🚨 ' + Math.round(best) + ' m';
        if (camera) { tmpV.set(LANES[i], 0, 10).project(camera); el.style.left = ((tmpV.x * .5 + .5) * 100).toFixed(1) + '%'; }
        else el.style.left = (30 + i * 20) + '%';
        el.classList.toggle('near', best < 30);
      } else el.style.opacity = '0';
    }
  }

  function renderHud(st) {
    if (!hud?.wanted) return;
    hud.wanted.classList.toggle('hidden', st === 0 && bust < .01);
    if (hud.stars) hud.stars.innerHTML = [1, 2, 3, 4, 5].map(i => `<i class="${i <= st ? 'on' : ''}">★</i>`).join('');
    if (hud.bust) hud.bust.style.width = Math.min(100, bust / BUST_TIME * 100) + '%';
    const need = 4 + st * 1.2;
    if (hud.escape) hud.escape.style.width = Math.min(100, escape / need * 100) + '%';
  }

  function endPursuit(escaped) {
    const st = stars();
    if (escaped && st > 0) onReward?.(400 * st, `ESCAPED ${'★'.repeat(st)} +${400 * st}`);
    pursuitStars = 0; heat = 0; bust = 0; escape = 0; engaged = false; blockCd = 22;
    cops.forEach(c => { c.userData.mode = 'fallback'; });
  }

  // Ergebnis: null | {title, text}
  function update(dt, ctx) {
    const { playing, velocity, boostOn, playerLaneX, jumpHeight, traffic, cruise, time } = ctx;
    // Blaulicht-Animation auch außerhalb der Fahrt
    const allCops = cops.concat(...blocks.map(b => b.cars));
    for (const c of allCops) {
      const L = c.userData.lights; if (!L) continue;
      const f = Math.floor((time * 7 + L.phase) % 4);
      const redOn = f === 0 || f === 2 ? 1 : .08, blueOn = f === 1 || f === 3 ? 1 : .08;
      L.red.color.setRGB(redOn, .1 * redOn, .1 * redOn); L.blue.color.setRGB(.1 * blueOn, .3 * blueOn, blueOn);
      L.rg.material.opacity = redOn * .95; L.bg.material.opacity = blueOn * .95;
    }
    if (!playing) {
      camFocus = Math.max(0, camFocus - dt * 1.6);
      radarSlots.forEach(e => e.style.opacity = '0');
      siren.silence();
      if (active) { active = false; }
      if (hud?.flash) hud.flash.classList.remove('on');
      return null;
    }
    active = true;
    const move = velocity / 3.6 * dt;
    const PZ = 5;

    // Hitze: Nitro, Zeit
    if (boostOn) heat += 3.2 * dt * calmK;
    heat += .12 * dt * calmK;   // ruhiger Modus: Fahndung steigt halb so schnell
    let st = stars();
    if (st > 0) pursuitStars = Math.max(pursuitStars, st);
    st = stars();
    if (st > lastStars) { message?.(`🚨 FAHNDUNGSSTUFE ${'★'.repeat(st)}`); onEvent?.('star'); if (hud?.wanted) { hud.wanted.classList.remove('pulse'); void hud.wanted.offsetWidth; hud.wanted.classList.add('pulse'); } }
    lastStars = st;

    // Streifenwagen nachschicken
    const wantCops = st === 0 ? 0 : Math.min(4, st >= 5 ? 4 : Math.ceil(st * .75) + (st >= 2 ? 1 : 0));
    spawnCd -= dt;
    const chasing = cops.filter(c => c.userData.mode !== 'fallback' && c.userData.kind !== 'interceptor').length;
    interCd -= dt;
    if (st >= 5 && interCd <= 0 && !cops.some(c => c.userData.kind === 'interceptor' && c.userData.mode !== 'fallback')) { interCd = 25; spawnInterceptor(); }
    if (st > 0 && !(engaged && escape > 0) && chasing + loading < wantCops && spawnCd <= 0) { spawnCd = 3.5 + Math.random() * 2; spawnChaser(playerLaneX); }

    // Straßensperren ab 3 Sternen
    blockCd -= dt;
    if (st >= 3 && blockCd <= 0 && blocks.length === 0) { blockCd = 22 + Math.random() * 10; spawnRoadblock(); }

    const vmax = cruise * (0.97 + 0.06 * st);
    const playerLane = LANES.reduce((a, l) => Math.abs(l - playerLaneX) < Math.abs(a - playerLaneX) ? l : a, 0);
    let nearest = Infinity, pinning = 0;

    for (let i = cops.length - 1; i >= 0; i--) {
      const c = cops[i], u = c.userData;
      const dz = c.position.z - PZ;                       // > 0: hinter dem Spieler
      if (u.kind === 'interceptor' && u.mode !== 'fallback') interceptorAI(c, u, dt, playerLane, velocity, cruise);
      else if (u.mode === 'fallback') u.v = Math.max(0, velocity - 90);
      else {
        // Ziel: hinter dem Spieler (z + 7), nach kurzer Zeit seitlich daneben (Einkeilen)
        let targetZ = PZ + 5.5;                     // dicht genug, dass die Verfolgungs-Kamera ihn zeigt
        if (u.mode === 'pin' && Math.abs(u.lane - playerLaneX) > 4) targetZ = PZ + .3;   // erst ganz in der Nachbarspur nach vorne ziehen
        const err = c.position.z - targetZ;
        u.v = THREE.MathUtils.clamp(velocity + THREE.MathUtils.clamp(err * 4, -70, 95), 0, vmax);
        if (Math.abs(err) < 3) u.tailTime += dt; else u.tailTime = Math.max(0, u.tailTime - dt * .5);
        u.aiTimer -= dt;
        if (u.aiTimer <= 0) {
          u.aiTimer = .8 + Math.random() * .8;
          if (u.mode === 'chase' && u.tailTime > 1.2) {
            const side = LANES.filter(l => Math.abs(l - playerLane) > 4 && Math.abs(l - playerLane) < 5.5);
            const free = side.filter(l => !cops.some(o => o !== c && Math.abs(o.userData.lane - l) < .5 && Math.abs(o.position.z - c.position.z) < 9));
            if (free.length) { u.targetLane = free[Math.floor(Math.random() * free.length)]; u.mode = 'pin'; }
          } else if (u.mode === 'chase') {
            // hinter dem Spieler in seine Spur, aber nur wenn kein Überlappen
            if (dz > 6.5 && !cops.some(o => o !== c && Math.abs(o.userData.lane - playerLane) < .5 && Math.abs(o.position.z - c.position.z) < 9)) u.targetLane = playerLane;
          } else if (u.mode === 'pin' && (Math.abs(u.targetLane - playerLane) < .5 || Math.abs(u.targetLane - playerLane) > 6)) {
            u.mode = 'chase'; u.tailTime = 0;               // Spieler hat die Spur gewechselt
          }
        }
        // Spurwechsel nie in den Spieler hinein
        if (Math.abs(u.targetLane - playerLaneX) < 2.4 && Math.abs(c.position.z - PZ) < 6.5) u.targetLane = u.lane;
        // Verkehr vor dem Streifenwagen ausweichen / abbremsen
        const blocker = traffic.find(t => Math.abs(t.userData.lane - u.lane) < 1.6 && t.position.z < c.position.z && t.position.z > c.position.z - 16);
        if (blocker) {
          const alt = LANES.filter(l => Math.abs(l - u.lane) > 4 && Math.abs(l - u.lane) < 5.5 && !traffic.some(t => Math.abs(t.userData.lane - l) < 1.6 && Math.abs(t.position.z - c.position.z) < 18) && !(Math.abs(l - playerLaneX) < 2.4 && Math.abs(c.position.z - PZ) < 6.5));
          if (alt.length) u.targetLane = alt[0]; else u.v = Math.min(u.v, Math.max(0, copVFor(blocker.userData.v, velocity)));
        }
      }
      spinWheels?.(c, u.v / 3.6 * dt * SPEED_K);
      // Bewegung (gleiche Umrechnung wie der Verkehr)
      c.position.z += (velocity / 3.6 - u.v / 3.6) * dt * SPEED_K;
      const lanePrev = u.lane;
      u.lane = THREE.MathUtils.lerp(u.lane, u.targetLane, Math.min(1, dt * 2.2));
      c.position.x = u.lane;
      c.rotation.y = THREE.MathUtils.lerp(c.rotation.y, -(u.lane - lanePrev) / Math.max(dt, 1e-3) * .025, Math.min(1, dt * 8));

      const lat = Math.abs(u.lane - playerLaneX), lon = Math.abs(c.position.z - PZ);
      if (u.mode !== 'fallback') nearest = Math.min(nearest, Math.hypot(lat, c.position.z - PZ));
      // Interceptor: Treffer schiebt den BUSTED-Balken stark nach oben statt Unfall
      if (u.kind === 'interceptor') {
        if (lat < 2.1 && lon < 3.4 && jumpHeight < 1.65 && !u.hit && u.mode !== 'fallback') { u.hit = true; bust += BUST_TIME * .55; heat += 5; message?.('💥 GERAMMT!'); onEvent?.('rammed'); }
      }
      // Zusammenstoß mit dem Spieler
      else if (lat < 2.1 && lon < 3.4) {
        if (jumpHeight > 1.65) { if (!u.jumped) { u.jumped = true; heat += 6; onReward?.(350, 'COP AIR PASS +350'); } }
        else return { title: 'WRECKED<br><em>BY POLICE.</em>', text: 'Zusammenstoß mit der Polizei' };
      } else if (lat >= 2.1 && lat < 5.3 && lon < 6.8 && u.mode !== 'fallback' && u.kind !== 'interceptor') {   // nur seitliches Einkeilen
        pinning++;
      } else if (lat >= 2.1 && lat < 3.4 && lon < 3 && !u.nearMiss) {
        u.nearMiss = true; heat += 7; onReward?.(250, 'COP NEAR MISS +250');
      }
      if (c.position.z > 160 || c.position.z < -320) { removeCop(c); cops.splice(i, 1); }
    }

    // Straßensperren
    for (let i = blocks.length - 1; i >= 0; i--) {
      const b = blocks[i];
      b.z += move;
      b.cars.forEach(c => { c.position.z = b.z; });
      if (b.strip) b.strip.position.z = b.z + 6;
      // Verkehr staut sich vor der Sperre (bleibt stehen statt hindurchzufahren)
      // Verkehr bewegt sich mit (velocity - v) * 1.8, die Sperre mit velocity -> stehend relativ zur Straße bei v = velocity * (1 - 1/1.8)
      const standV = velocity * (1 - 1 / trafficK);
      for (const t of traffic) {
        const laneIdx = LANES.findIndex(l => Math.abs(l - t.userData.lane) < 1.6);
        if (laneIdx >= 0 && laneIdx !== b.gap && t.position.z > b.z - 25 && t.position.z < b.z + 12) { t.userData.v = standV; t.userData.targetLane = t.userData.lane = LANES[laneIdx]; t.userData.queued = true; }
      }
      for (const c of b.cars) {
        const lat = Math.abs(c.position.x - playerLaneX), lon = Math.abs(c.position.z - PZ);
        if (lat < 2.6 && lon < 2.7 && jumpHeight < 1.65) return { title: 'WRECKED<br><em>ROADBLOCK.</em>', text: 'In die Straßensperre gekracht' };
      }
      if (b.strip) {
        const lat = Math.abs(b.strip.position.x - playerLaneX), lon = Math.abs(b.strip.position.z - PZ);
        if (lat < 2.6 && lon < 1.1 && jumpHeight < .5) return { title: 'BUSTED<br><em>SPIKES.</em>', text: 'Reifen auf dem Nagelband zerstört' };
      }
      if (!b.passed && b.z > PZ + 4) { b.passed = true; heat += 8; onReward?.(500, 'ROADBLOCK EVADED +500'); }
      if (b.z > 60) { b.cars.forEach(removeCop); if (b.strip) scene.remove(b.strip); blocks.splice(i, 1); }
    }

    // Festnahme / Entkommen
    st = stars();
    if (pinning > 0) bust += dt * (.55 + .15 * st) * (1 + .4 * (pinning - 1)) * (velocity < 170 ? 1.8 : 1);
    else bust = Math.max(0, bust - dt * .7);
    if (bust >= BUST_TIME) { bust = 0; return { title: 'BUSTED<br><em>ARRESTED.</em>', text: 'Von der Polizei gestellt' }; }
    const blockAhead = blocks.some(b => !b.passed);
    if (nearest < 60) engaged = true;
    if (st > 0 && engaged && nearest > 60 && !blockAhead && loading === 0) {
      escape += dt;
      if (escape >= 4 + st * 1.2) endPursuit(true);
    } else escape = Math.max(0, escape - dt * 1.5);

    // Hubschrauber ab 4 Sternen
    heliLevel = THREE.MathUtils.clamp(heliLevel + (stars() >= 4 ? dt * .5 : -dt * .5), 0, 1);
    heli.visible = heliLevel > .01;
    if (heli.visible) {
      const sweep = stars() >= 5 ? Math.sin(time * 1.3) * 2.5 : 0;
      heli.position.set(THREE.MathUtils.lerp(heli.position.x || 0, playerLaneX * .5 - 7, dt * .8), 20 + (1 - heliLevel) * 25 + Math.sin(time * .9) * .8, -55);
      heli.rotation.set(-.08, Math.PI + .35, Math.sin(time * .7) * .05);
      heli.userData.rotor.rotation.y += dt * 38;
      const tx = playerLaneX + sweep, tz = PZ;
      spotTarget.position.set(tx, 0, tz);
      spot.position.copy(heli.position).add(new THREE.Vector3(0, -1.5, 0));
      spot.intensity = 900 * heliLevel;
      const down = new THREE.Vector3(tx, 0, tz).sub(spot.position);
      const len = down.length();
      beam.position.copy(spot.position);
      beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), down.normalize());
      beam.scale.set(len, len, len);
      beam.material.opacity = .07 * heliLevel;
      beam.visible = true;
    } else { spot.intensity = 0; beam.visible = false; }

    // Kamera-Fokus: 1 sobald ein jagender Cop näher als 70 m ist oder eine Sperre naht
    const focusWanted = (Number.isFinite(nearest) && nearest < 70) || blocks.some(b => !b.passed && b.z > -120) ? 1 : 0;
    camFocus = THREE.MathUtils.clamp(camFocus + (focusWanted - camFocus) * Math.min(1, dt * 1.6), 0, 1);
    renderRadar(ctx.camera);
    // Sirene + Bildschirmrand
    const close = Number.isFinite(nearest) ? THREE.MathUtils.clamp(1 - (nearest - 8) / 90, 0, 1) : 0;
    sirenLevel = THREE.MathUtils.lerp(sirenLevel, st > 0 ? Math.max(close, blockAhead ? .35 : 0, heli.visible ? .25 : 0) : 0, Math.min(1, dt * 3));
    siren.update(sirenLevel, st, time);
    if (hud?.flash) hud.flash.classList.toggle('on', st > 0 && sirenLevel > .15);
    renderHud(st);
    return null;
  }

  let calmK = 1;
  // ruhiger Modus: statt Festnahme/Unfall wird die Verfolgung einfach beendet
  function forgive() { endPursuit(false); clearAll(); }
  function setCalm(b) { calmK = b ? .5 : 1; }
  function setStartHeat(h) { heat = Math.max(heat, h); }
  let spotEnabled = true;
  function setSpotlight(on) { spotEnabled = !!on; spot.visible = spotEnabled; }
  function allowTrafficSpawn() { return !blocks.some(b => !b.passed && b.z > -235); }
  function stop() { active = false; siren.silence(); }
  function onVisibility(hidden) { if (hidden) siren.suspend(); else siren.unlock(); }

  return { forgive, setCalm, setStartHeat, setSpotlight, reset, notify, update, allowTrafficSpawn, stop, onVisibility, get stars() { return stars(); }, get cameraFocus() { return camFocus; }, get heat() { return heat; }, _debug: { spawnRoadblock: () => spawnRoadblock(), get cops() { return cops; }, get blocks() { return blocks; }, get bust() { return bust; }, get escape() { return escape; }, heli, spot } };
}
