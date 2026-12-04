// AUTOHAUS + GARAGE: eigene 3D-Halle (eigene Szene + Kamera).
//  - AUTOHAUS: alle Autos ansehen, Datenblatt, kaufen
//  - GARAGE:   nur eigene Autos; auswählen und tunen (Lack, Felgen, Karosserie, Fahrwerk, Leistung, 3 Setups)
//  Tuning ist erst eine Vorschau: SPEICHERN bezahlt und übernimmt, VERWERFEN setzt zurück.
// Das Rennen und die Straße werden nicht berührt; gerendert wird nur, solange die Halle offen ist.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { applyCarStyle } from './garageStyle.js';
import { FINISHES, PRESET_COLORS, RIM_DESIGNS, STRIPE_TYPES, TINTS, SPOILERS, KIT_PARTS, SUSPENSION, PERF_PARTS, PERF_MAX,
  normalizeStyle, styleChanges, perfChanges, partCost, statBars, getSetups, categoryPrice } from './tuning.js';

export function createShowroom(o) {
  // o: { renderer, cars, loadCarModel, db, message(s), sfx, credits(), spend(n), isOwned(i), buyCar(i), chosen(), choose(i),
  //      getLevels(i), setLevels(i, lv), onStyleChanged(i, style), onClose() }
  const { renderer, cars } = o;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x06080c);
  scene.fog = new THREE.Fog(0x06080c, 36, 110);
  const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, .1, 120);

  // Spiegelungen im Lack: Studio-Umgebung (einmalig vorberechnet)
  let envReady = false;
  function ensureEnv() {
    if (envReady) return; envReady = true;
    try {
      const pm = new THREE.PMREMGenerator(renderer);
      scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
      scene.environmentIntensity = .55;
      pm.dispose();
    } catch (e) { console.warn('Showroom ohne Spiegelungen (Umgebung nicht verfügbar):', e.message); }
  }

  // ---------- Halle ----------
  const floor = new THREE.Mesh(new THREE.CircleGeometry(70, 120), new THREE.MeshStandardMaterial({ color: 0x0d1015, roughness: .3, metalness: .5 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const grid = new THREE.GridHelper(140, 90, 0x1f2a38, 0x131a23); grid.position.y = .003; scene.add(grid);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(52, 52, 16, 120, 1, true), new THREE.MeshStandardMaterial({ color: 0x0a0d12, roughness: .9, side: THREE.BackSide }));
  wall.position.y = 8; scene.add(wall);
  const neonA = new THREE.MeshBasicMaterial({ color: 0xd9ff3f }), neonB = new THREE.MeshBasicMaterial({ color: 0x31c8ff });
  for (let i = 0; i < 56; i++) {
    const a = i / 56 * Math.PI * 2, strip = new THREE.Mesh(new THREE.BoxGeometry(.16, 9, .16), i % 2 ? neonA : neonB);
    strip.position.set(Math.sin(a) * 51.6, 5, Math.cos(a) * 51.6); scene.add(strip);
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(51.5, .08, 6, 240), neonB); ring.rotation.x = Math.PI / 2; ring.position.y = .6; scene.add(ring);
  for (const x of [-4.5, 0, 4.5]) { const panel = new THREE.Mesh(new THREE.BoxGeometry(2.4, .08, 11), new THREE.MeshBasicMaterial({ color: 0xf2f6ff })); panel.position.set(x, 9.5, 0); scene.add(panel); }
  const table = new THREE.Group(); scene.add(table);
  // großer Drehteller (Radius wird an die Anzahl der Autos angepasst), Autos im Kreis darauf
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.03, .14, 96), new THREE.MeshStandardMaterial({ color: 0x14181f, roughness: .25, metalness: .85 }));
  disc.position.y = .07; disc.receiveShadow = true; table.add(disc);
  const discRing = new THREE.Mesh(new THREE.TorusGeometry(1, .035 / 4, 8, 160), neonA); discRing.rotation.x = Math.PI / 2; discRing.position.y = .15; table.add(discRing);
  const spot = new THREE.Mesh(new THREE.RingGeometry(2.7, 2.78, 64), neonB); spot.rotation.x = -Math.PI / 2; spot.position.y = .145; scene.add(spot);   // Markierung vorne
  const ringGroup = new THREE.Group(); ringGroup.position.y = .14; table.add(ringGroup);
  scene.add(new THREE.HemisphereLight(0x9fb3c8, 0x0a0a0a, .5));
  const key = new THREE.SpotLight(0xffffff, 520, 40, .55, .6, 1.5); key.position.set(6, 10, 7); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0004; scene.add(key);
  const rim = new THREE.SpotLight(0x7fcfff, 380, 40, .6, .7, 1.5); rim.position.set(-8, 6, -7); scene.add(rim);
  const front = new THREE.SpotLight(0xffe9c8, 260, 30, .6, .8, 1.5); front.position.set(-3, 4, 9); scene.add(front);
  [key, rim, front].forEach(l => scene.add(l.target));
  const placeLights = (R, z = R) => { key.position.set(6, 10, z + 7); rim.position.set(-8, 6, z - 7); front.position.set(-3, 4, z + 9); [key, rim, front].forEach(l => l.target.position.set(0, .6, z)); spot.position.z = R; };

  // ---------- TUNING-BOX (vor dem Karussell; das Auto fährt vom Teller hinein) ----------
  const BAY_GAP = 13;
  const bay = new THREE.Group(); scene.add(bay);
  const plat = new THREE.Mesh(new THREE.BoxGeometry(7.2, .14, 9.6), new THREE.MeshStandardMaterial({ color: 0x10151c, roughness: .35, metalness: .8 }));
  plat.position.y = .07; plat.receiveShadow = true; bay.add(plat);
  const bayNeon = new THREE.MeshBasicMaterial({ color: 0x45d5ff });
  for (const [w, d, x, z] of [[7.2, .08, 0, 4.8], [7.2, .08, 0, -4.8], [.08, 9.6, 3.6, 0], [.08, 9.6, -3.6, 0]]) { const e = new THREE.Mesh(new THREE.BoxGeometry(w, .05, d), bayNeon); e.position.set(x, .15, z); bay.add(e); }
  const steel = new THREE.MeshStandardMaterial({ color: 0x1b222c, roughness: .4, metalness: .85 });
  const barMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
  for (const z of [-4.3, 4.3]) {
    for (const x of [-3.5, 3.5]) { const pl = new THREE.Mesh(new THREE.BoxGeometry(.26, 4.4, .26), steel); pl.position.set(x, 2.2, z); bay.add(pl); }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(7.26, .28, .3), steel); beam.position.set(0, 4.4, z); bay.add(beam);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(6.4, .06, .14), barMat); lamp.position.set(0, 4.24, z); bay.add(lamp);
  }
  const bayLight = new THREE.SpotLight(0xffffff, 0, 34, .62, .55, 1.4); bayLight.position.set(0, 11, 2); bay.add(bayLight); bay.add(bayLight.target);
  const scanMat = new THREE.MeshBasicMaterial({ color: 0x9dff3f, transparent: true, opacity: .22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const scan = new THREE.Mesh(new THREE.PlaneGeometry(7, 2.2), scanMat); scan.position.y = 1.1; scan.visible = false; bay.add(scan);
  const scanLine = new THREE.Mesh(new THREE.BoxGeometry(7, .03, .03), new THREE.MeshBasicMaterial({ color: 0xd9ff3f })); scan.add(scanLine); scanLine.position.y = 1.1;
  let bayPower = 0, stage = 'select', animT = 0, camBlend = 0, bayYaw = 1, drive = null, scanT = -1;
  const ease = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

  // ---------- Kamera-Steuerung ----------
  let yaw = .7, pitch = .2, dist = 9, dragging = false, lastX = 0, lastY = 0, idle = 0, pinch = 0, clock = 0;
  const onUI = e => e.target.closest?.('.sr-panel, .sr-top, .sr-bottom');
  const onDown = e => { if (!open || onUI(e)) return; dragging = true; lastX = e.clientX; lastY = e.clientY; idle = 0; };
  const onMove = e => { if (!dragging) return; if (stage === 'tune') bayYaw = THREE.MathUtils.clamp(bayYaw - (e.clientX - lastX) * .006, -1.9, 1.9); else yaw = THREE.MathUtils.clamp(yaw - (e.clientX - lastX) * .006, -.9, .9); pitch = THREE.MathUtils.clamp(pitch + (e.clientY - lastY) * .004, .05, .55); lastX = e.clientX; lastY = e.clientY; };
  const onUp = () => { dragging = false; };
  const onWheel = e => { if (!open || e.target.closest?.('.sr-panel')) return; dist = THREE.MathUtils.clamp(dist + e.deltaY * .006, 5.5, 13); };
  const onTouch = e => { if (!open || e.touches.length !== 2) { pinch = 0; return; } const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (pinch) dist = THREE.MathUtils.clamp(dist - (d - pinch) * .02, 5.5, 13); pinch = d; };
  if (typeof window !== 'undefined') {
    window.addEventListener('pointerdown', onDown); window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
    window.addEventListener('wheel', onWheel, { passive: true }); window.addEventListener('touchmove', onTouch, { passive: true });
  }

  // ---------- Zustand ----------
  let open = false, mode = 'garage', view = 0, car = null, loadToken = 0, tab = 'paint';
  let carousel = [], R = 0, angle = 0, targetAngle = 0;
  let saved = normalizeStyle({}), draft = normalizeStyle({}), lvSaved = {}, lvDraft = {};
  const allStyles = () => o.db.get('carStyle', {}) || {};
  const allSetups = () => o.db.get('carSetups', {}) || {};
  const list = () => mode === 'garage' ? cars.map((_, i) => i).filter(i => o.isOwned(i)) : cars.map((_, i) => i);
  const clone = x => JSON.parse(JSON.stringify(x));
  const pendingList = () => mode === 'garage' && o.isOwned(view) ? [...styleChanges(saved, draft), ...perfChanges(lvSaved, lvDraft)] : [];
  const pendingCost = () => pendingList().reduce((s, c) => s + c.price, 0);
  const hasPending = () => pendingList().length > 0;
  const fmt = n => n.toLocaleString('de-DE');

  function loadState() {
    saved = normalizeStyle(allStyles()[view]); draft = clone(saved);
    lvSaved = Object.assign({}, o.getLevels(view)); lvDraft = Object.assign({}, lvSaved);
  }
  // ---------- Karussell ----------
  const LITE_HIDE = /^(Seat.*|Skin|Carpet|Speaker|Pedal|Belt.*|Headliner.*|Screen.*|Screens|Wood|Handle_Cup|Damper|Spring|Under|Chassis|Bolt|Steel|Steel_Dark|Wiper|Plate_Back|Rubber|Seal)$/i;
  const LITE_SHADOW = /^(Paint_.*|Glass.*|Tyre|Sidewall|Carbon)$/i;
  const slotAngle = k => carousel.length ? k / carousel.length * Math.PI * 2 : 0;
  const entryOf = i => carousel.find(e => e.i === i);
  function buildRing() {
    carousel.forEach(e => { e.token = -1; }); ringGroup.clear(); car = null;
    const l = list();
    R = l.length <= 1 ? 0 : Math.max(7.5, l.length * 6 / (Math.PI * 2));   // 6 m von Auto zu Auto
    bay.position.z = R + BAY_GAP;
    const D = R + 3.4; disc.scale.set(D, 1, D); discRing.scale.set(D + .05, D + .05, 1);
    placeLights(R);
    carousel = l.map((i, k) => {
      const holder = new THREE.Group(), a = k / l.length * Math.PI * 2;
      holder.position.set(Math.sin(a) * R, 0, Math.cos(a) * R); holder.rotation.y = a + Math.PI;   // Front nach außen
      ringGroup.add(holder);
      return { i, holder, lite: null, full: null, token: 0 };
    });
    angle = targetAngle = -slotAngle(Math.max(0, l.indexOf(view))); table.rotation.y = angle;
    // vorderes Auto zuerst, die anderen nacheinander (schont Handy und Netz)
    const order = carousel.slice().sort((a, b) => (a.i === view ? -1 : 0) - (b.i === view ? -1 : 0));
    order.reduce((p, e) => p.then(() => liteInto(e)), Promise.resolve());
  }
  async function liteInto(e) {
    const token = ++e.token;
    const m = await o.loadCarModel(e.i).catch(() => null);
    if (!m || token !== e.token || !carousel.includes(e)) return;
    const g = new THREE.Group(); g.add(m);
    applyCarStyle(g, mode === 'garage' ? normalizeStyle(allStyles()[e.i]) : {});
    g.traverse(x => { if (!x.isMesh) return; const n = (Array.isArray(x.material) ? x.material[0] : x.material)?.name || ''; if (LITE_HIDE.test(n)) { x.visible = false; return; } x.castShadow = LITE_SHADOW.test(n); x.receiveShadow = false; });
    if (e.lite) e.holder.remove(e.lite);
    e.lite = g; g.visible = !e.full; e.holder.add(g);
  }
  function releaseFull(e) {
    if (!e) return;
    if (e.full) { e.holder.remove(e.full); e.full = null; }
    if (e.dirty || !e.lite) { e.dirty = false; liteInto(e); } else e.lite.visible = true;
  }
  async function showCar(i) {
    const token = ++loadToken, e = entryOf(i);
    if (!e) return;
    const model = await o.loadCarModel(i);
    if (token !== loadToken || !carousel.includes(e)) return;
    const g = new THREE.Group(); g.add(model);
    g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    applyCarStyle(g, mode === 'garage' ? draft : {});
    if (e.full) e.holder.remove(e.full);
    e.full = g; e.holder.add(g); if (e.lite) e.lite.visible = false;
    car = g;
    if (tab === 'susp') refresh(false);                  // max. Tieferlegung des Autos anzeigen
  }
  // ---------- Reinfahren in die Tuning-Box / zurück auf den Teller ----------
  const wheelsOf = g => { if (!g.userData.wheels) { g.userData.wheels = []; g.traverse(x => { if (/^Wheel_(FL|FR|RL|RR)$/i.test(x.name)) g.userData.wheels.push(x); }); } return g.userData.wheels; };
  function enterTune() {
    const e = entryOf(view);
    if (!car || !e || e.full !== car) { o.message('Auto lädt noch …'); return; }
    if (Math.abs(targetAngle - angle) > .02) return;            // Teller dreht noch
    stage = 'in'; animT = 0; scanT = -1;
    scene.attach(car);
    // Drehung sauber als reine Gierdrehung setzen: three.js zerlegt 180° sonst oft in X=180°/Z=180°,
    // und das Eintauchen (rotation.x) würde das Auto auf den Kopf stellen
    const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(car.quaternion);
    car.rotation.set(0, Math.atan2(fwd.x, fwd.z), 0);
    drive = { car, from: car.position.clone(), to: new THREE.Vector3(0, car.position.y, bay.position.z), rotY: car.rotation.y, last: car.position.z };
    o.sfx?.start?.();
    refresh(false);
  }
  function leaveTune() {
    if (stage !== 'tune') return;
    if (hasPending()) { if (!confirmLeave()) return; draft = clone(saved); lvDraft = Object.assign({}, lvSaved); previewStyle(); }
    const e = entryOf(view);
    e.holder.updateMatrixWorld(true);
    drive = { car, from: car.position.clone(), to: e.holder.getWorldPosition(new THREE.Vector3()).setY(car.position.y), back: true, last: car.position.z };
    stage = 'out'; animT = 0; scan.visible = false;
    o.sfx?.start?.();
    refresh(false);
  }
  function updateDrive(dt) {
    if (stage !== 'in' && stage !== 'out') return;
    const T = 2.5; animT += dt;
    const u = Math.min(1, animT / T), k = ease(u), c = drive.car;
    c.position.lerpVectors(drive.from, drive.to, k);
    const dz = c.position.z - drive.last; drive.last = c.position.z;
    wheelsOf(c).forEach(w => { w.rotation.x += dz / .39; });                      // Räder rollen mit
    c.rotation.x = Math.sin(u * Math.PI * 2) * (drive.back ? .018 : -.028);         // eintauchen beim Anfahren/Bremsen
    camBlend = drive.back ? 1 - k : k;
    if (u >= 1) {
      c.rotation.x = 0;
      if (drive.back) {
        const e = entryOf(view); e.holder.add(c); c.position.set(0, 0, 0); c.rotation.set(0, 0, 0);
        stage = 'select'; camBlend = 0;
      } else { stage = 'tune'; scanT = 0; camBlend = 1; o.sfx?.reward?.(2); }
      drive = null; refresh(false);
    }
  }

  // Teller auf das Auto drehen (kürzester Weg)
  function rotateTo(i) {
    const k = carousel.findIndex(e => e.i === i); if (k < 0) return;
    let t = -slotAngle(k);
    while (t - angle > Math.PI) t -= Math.PI * 2;
    while (t - angle < -Math.PI) t += Math.PI * 2;
    targetAngle = t;
  }
  // Vorschau höchstens einmal pro Bild neu aufbauen (Schieberegler/Farbrad feuern sehr oft)
  let restylePending = false;
  function previewStyle() {
    if (restylePending) return; restylePending = true;
    const run = () => { restylePending = false; if (car && mode === 'garage') applyCarStyle(car, draft); };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run); else run();
  }

  // ---------- UI ----------
  const el = document.createElement('div');
  el.id = 'showroom'; el.className = 'showroom hidden';
  el.innerHTML = `
    <div class="sr-top"><button class="sr-back">← ZURÜCK</button><div class="sr-title"><small></small><b></b></div><div class="sr-credits"><small>CREDITS</small><b></b></div></div>
    <div class="sr-bottom">
      <button class="sr-prev">◀</button>
      <div class="sr-info"><small class="sr-idx"></small><h2 class="sr-name"></h2><div class="sr-stats"></div><button class="sr-action"></button><button class="sr-drive hidden"></button></div>
      <button class="sr-next">▶</button>
    </div>
    <div class="sr-panel">
      <div class="sr-tabs"></div>
      <div class="sr-content"></div>
      <div class="sr-save hidden"><div class="sr-save-info"><b></b><small></small></div><button class="sr-discard">VERWERFEN</button><button class="sr-commit">SPEICHERN</button></div>
    </div>
    <div class="sr-hint">ZIEHEN ZUM DREHEN · MAUSRAD / ZWEI FINGER ZUM ZOOMEN</div>`;
  document.getElementById('hud').appendChild(el);
  const $ = s => el.querySelector(s);
  const content = $('.sr-content');

  const confirmLeave = () => !hasPending() || (typeof confirm !== 'function') || confirm('Ungespeicherte Tuning-Änderungen verwerfen?');
  function goTo(i) {
    if (i === view && car) return;
    releaseFull(entryOf(view)); car = null;
    view = i; loadState(); rotateTo(i); idle = 0; refresh(true);
  }
  function step(d) {
    if (stage !== 'select') return;
    if (!confirmLeave()) return;
    const l = list(), at = Math.max(0, l.indexOf(view));
    goTo(l[(at + d + l.length) % l.length]);
  }
  $('.sr-back').onclick = () => { if (stage === 'tune') { leaveTune(); return; } if (stage !== 'select') return; if (confirmLeave()) o.onClose?.(); };
  $('.sr-prev').onclick = () => step(-1);
  $('.sr-next').onclick = () => step(1);
  $('.sr-action').onclick = () => {
    if (mode === 'shop') {
      if (o.isOwned(view)) { setMode('garage', view); return; }
      if (o.buyCar(view)) { o.message(cars[view][0] + ' GEKAUFT – JETZT IN DEINER GARAGE'); o.sfx?.escaped?.(); }
      else o.message('Nicht genug Credits');
    } else if (o.isOwned(view) && stage === 'select') { if (o.chosen() !== view) { o.choose(view); o.message(cars[view][0] + ' AUSGEWÄHLT'); } enterTune(); return; }
    refresh(false);
  };
  // Eigener Knopf: Auto auswählen und direkt zurück zum Start (ohne Umweg übers Tuning)
  $('.sr-drive').onclick = () => {
    if (stage !== 'select' || !o.isOwned(view)) return;
    if (o.chosen() !== view) o.choose(view);
    o.message(cars[view][0] + ' AUSGEWÄHLT – BEREIT ZUM RENNEN');
    if (confirmLeave()) o.onClose?.();
  };
  $('.sr-discard').onclick = () => { draft = clone(saved); lvDraft = Object.assign({}, lvSaved); previewStyle(); refresh(false); o.message('Änderungen verworfen'); };
  $('.sr-commit').onclick = () => commit();

  function commit() {
    const cost = pendingCost();
    if (!hasPending()) return;
    if (cost > 0 && !o.spend(cost)) { o.message(`Nicht genug Credits (${fmt(cost)} CR nötig)`); return; }
    saved = normalizeStyle(draft); draft = clone(saved);
    const styles = allStyles(); styles[view] = saved; o.db.set('carStyle', styles);
    const sets = allSetups(), cur = getSetups(sets, view, saved); cur.slots[cur.active] = saved; sets[view] = cur; o.db.set('carSetups', sets);
    if (perfChanges(lvSaved, lvDraft).length) { o.setLevels(view, Object.assign({}, lvDraft)); lvSaved = Object.assign({}, lvDraft); }
    o.onStyleChanged?.(view, saved);
    const ce = entryOf(view); if (ce) ce.dirty = true;
    o.sfx?.coin?.();
    o.message(cost ? `TUNING GESPEICHERT · −${fmt(cost)} CR` : 'TUNING GESPEICHERT');
    refresh(false);
  }

  function loadSlot(n) {
    if (!confirmLeave()) return;
    const sets = allSetups(), cur = getSetups(sets, view, saved);
    cur.slots[cur.active] = saved;                     // aktuelles Setup sichern
    cur.active = n; sets[view] = cur; o.db.set('carSetups', sets);
    saved = normalizeStyle(cur.slots[n]); draft = clone(saved); lvDraft = Object.assign({}, lvSaved);
    const styles = allStyles(); styles[view] = saved; o.db.set('carStyle', styles);
    o.onStyleChanged?.(view, saved);
    const ce = entryOf(view); if (ce) ce.dirty = true;
    previewStyle(); o.message(`SETUP ${n + 1} GELADEN`); refresh(false);
  }

  // ---------- Bausteine ----------
  const get = path => path.split('.').reduce((a, k) => a?.[k], draft);
  const set = (path, v) => { const ks = path.split('.'), last = ks.pop(); ks.reduce((a, k) => a[k], draft)[last] = v; };
  const priceTag = k => { const p = categoryPrice(k, draft); return p ? `<em>${fmt(p)} CR</em>` : ''; };
  const head = (title, k) => `<h3>${title}${k ? priceTag(k) : ''}</h3>`;
  function colorRow(path, allowStock = true) {
    const cur = get(path);
    return `<div class="cl-row">${allowStock ? `<button class="cl stock${!cur ? ' sel' : ''}" data-act="color" data-k="${path}" data-v="">SERIE</button>` : ''}` +
      PRESET_COLORS.map(c => `<button class="cl${cur === c ? ' sel' : ''}" data-act="color" data-k="${path}" data-v="${c}" style="background:${c}"></button>`).join('') +
      `<label class="cl pick${cur && !PRESET_COLORS.includes(cur) ? ' sel' : ''}" style="${cur && !PRESET_COLORS.includes(cur) ? 'background:' + cur : ''}">🎨<input type="color" data-k="${path}" value="${cur || '#c4121d'}"></label></div>`;
  }
  const opts = (path, names) => `<div class="op-row">${names.map((n, i) => `<button class="op${get(path) === i ? ' sel' : ''}" data-act="set" data-k="${path}" data-v="${i}">${n}</button>`).join('')}</div>`;
  const finishRow = path => `<div class="op-row">${Object.entries(FINISHES).map(([k, f]) => `<button class="op${get(path) === k ? ' sel' : ''}" data-act="finish" data-k="${path}" data-v="${k}">${f.name}</button>`).join('')}</div>`;

  function tabPaint() {
    return head('LACKFARBE', 'paint') + colorRow('paint.c') + head('LACKART') + finishRow('paint.f') +
      head('RENNSTREIFEN', 'stripe') + opts('stripe.t', STRIPE_TYPES) + (draft.stripe.t ? colorRow('stripe.c', false) : '') +
      head('SCHEIBENTÖNUNG', 'tint') + opts('tint', TINTS);
  }
  function tabRim() {
    return head('FELGEN-DESIGN', 'rimDesign') + opts('rimDesign', RIM_DESIGNS) + head('FELGENFARBE', 'rim') + colorRow('rim.c') + head('OBERFLÄCHE') + finishRow('rim.f') +
      head('BREMSSÄTTEL', 'caliper') + colorRow('caliper') + (draft.rimDesign ? '<p class="sr-note">Hinweis: Design-Felgen sind geschlossen, Bremssättel sieht man dann kaum.</p>' : '');
  }
  function tabBody() {
    return head('SPOILER', 'spoiler') + opts('spoiler', SPOILERS) + head('BODYKIT') +
      `<div class="op-row">${KIT_PARTS.map(([k, n]) => `<button class="op${draft[k] ? ' sel' : ''}" data-act="toggle" data-k="${k}">${draft[k] ? '✓ ' : ''}${n}<small>${fmt(categoryPrice(k, { ...draft, [k]: 1 }))} CR</small></button>`).join('')}</div>` +
      head('UNTERBODEN-NEON', 'neon') + colorRow('neon');
  }
  function tabSusp() {
    const maxRide = car?.userData.maxRide;
    return SUSPENSION.map(([k, n, unit, max]) => `${head(n, k)}<div class="sl-row"><input type="range" min="0" max="${max}" step="1" value="${draft[k]}" data-k="${k}"><b data-out="${k}">${draft[k]} ${unit}</b></div>` +
      (k === 'ride' && maxRide !== undefined && maxRide < max ? `<p class="sr-note">Dieses Auto kann höchstens ${maxRide} cm tiefer (sonst schleift die Karosserie).</p>` : '')).join('');
  }
  function tabPerf() {
    return `<h3>LEISTUNGSTEILE <em>${PERF_MAX} STUFEN</em></h3>` + PERF_PARTS.map(([k, n, desc]) => {
      const s = lvSaved[k] || 0, d = lvDraft[k] || 0;
      const seg = Array.from({ length: PERF_MAX }, (_, i) => `<i class="${i < s ? 'on' : i < d ? 'new' : ''}"></i>`).join('');
      return `<div class="pf"><div class="pf-t"><b>${n}</b><small>${desc} · STUFE ${d}/${PERF_MAX}</small><div class="pf-seg">${seg}</div></div>` +
        `<button class="pf-minus" data-act="lvdown" data-k="${k}" ${d <= s ? 'disabled' : ''}>−</button>` +
        `<button class="pf-plus" data-act="lvup" data-k="${k}" ${d >= PERF_MAX ? 'disabled' : ''}>${d >= PERF_MAX ? 'MAX' : '+ ' + fmt(partCost(k, d)) + ' CR'}</button></div>`;
    }).join('');
  }
  function tabSetups() {
    const cur = getSetups(allSetups(), view, saved);
    return `<h3>SETUPS <em>3 PLÄTZE</em></h3><p class="sr-note">Jedes Setup merkt sich die komplette Optik. Gespeicherte Setups wechseln ist kostenlos; Änderungen speicherst du immer ins aktive Setup.</p>` +
      cur.slots.map((s, n) => {
        const act = n === cur.active, st = act ? saved : s;
        const dot = st.paint.c || '#6b7480', parts = [st.spoiler ? SPOILERS[st.spoiler] : '', st.rimDesign ? RIM_DESIGNS[st.rimDesign] : '', ...KIT_PARTS.filter(([k]) => st[k]).map(([, n]) => n), st.ride ? `-${st.ride} CM` : ''].filter(Boolean);
        return `<div class="su${act ? ' act' : ''}"><i style="background:${dot}"></i><div><b>SETUP ${n + 1}${act ? ' · AKTIV' : ''}</b><small>${parts.join(' · ') || 'Serie'}</small></div>${act ? '' : `<button data-act="slot" data-v="${n}">LADEN</button>`}</div>`;
      }).join('');
  }
  function tabShop() {
    const c = cars[view];
    return `<h3>DATENBLATT</h3><div class="spec">${statBars(c[3], {}).map(([n, v]) => `<div><small>${n}</small><b>${v}</b></div>`).join('')}<div><small>PREIS</small><b>${c[2] ? fmt(c[2]) + ' CR' : 'GRATIS'}</b></div></div>` +
      `<h3>ALLE AUTOS</h3><div class="shop-list">${cars.map((cc, i) => `<button class="${i === view ? 'sel' : ''}" data-act="goto" data-v="${i}"><b>${cc[0]}</b><small>${o.isOwned(i) ? '✓ IN DEINER GARAGE' : fmt(cc[2]) + ' CR'}</small></button>`).join('')}</div>`;
  }

  const TABS = [['paint', 'LACK'], ['rim', 'FELGEN'], ['body', 'KAROSSERIE'], ['susp', 'FAHRWERK'], ['perf', 'LEISTUNG'], ['setups', 'SETUPS']];
  const bar = (label, v, up) => `<div class="sr-stat${up ? ' up' : ''}"><small>${label}</small><i><b style="width:${Math.round(Math.max(0, Math.min(1, v)) * 100)}%"></b></i></div>`;

  function updateSaveBar() {
    const p = pendingList(), cost = p.reduce((s, c) => s + c.price, 0);
    $('.sr-save').classList.toggle('hidden', !p.length);
    if (!p.length) return;
    $('.sr-save-info b').textContent = cost ? `${fmt(cost)} CR` : 'KOSTENLOS';
    $('.sr-save-info small').textContent = `${p.length} ÄNDERUNG${p.length > 1 ? 'EN' : ''}: ${p.map(c => c.label).join(', ')}`;
    $('.sr-commit').classList.toggle('poor', cost > o.credits());
  }
  function updateStats() {
    const c = cars[view], now = statBars(c[3], mode === 'garage' ? lvDraft : lvSaved), was = statBars(c[3], lvSaved);
    $('.sr-stats').innerHTML = now.map(([n, v, f], i) => bar(`${n} ${v}`, f, f > was[i][2] + 1e-6)).join('');
  }

  function refresh(loadModel) {
    const c = cars[view], owned = o.isOwned(view), isChosen = o.chosen() === view;
    const tuning = mode === 'garage' && stage !== 'select';
    $('.sr-title small').textContent = mode === 'shop' ? 'NEUE AUTOS' : tuning ? 'TUNING-BOX' : 'DEINE AUTOS';
    $('.sr-title b').textContent = mode === 'shop' ? 'AUTOHAUS' : tuning ? 'TUNING' : 'GARAGE';
    $('.sr-back').textContent = tuning ? '← KARUSSELL' : '← ZURÜCK';
    el.classList.toggle('garage-select', mode === 'garage' && stage === 'select');
    el.classList.toggle('in-tune', mode === 'garage' && stage === 'tune');
    el.classList.toggle('driving', stage === 'in' || stage === 'out');
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(measure);
    $('.sr-credits b').textContent = fmt(o.credits());
    const l = list();
    $('.sr-idx').textContent = `${l.indexOf(view) + 1} / ${l.length}` + (mode === 'shop' ? (owned ? ' · IN DEINER GARAGE' : ' · ZU VERKAUFEN') : isChosen ? ' · DEIN AUTO' : '');
    $('.sr-name').textContent = c[0];
    updateStats();
    const act = $('.sr-action');
    if (mode === 'shop') { act.textContent = owned ? 'IN DER GARAGE ANSEHEN →' : `KAUFEN · ${fmt(c[2])} CR`; act.disabled = false; act.classList.toggle('buy', !owned); }
    else if (stage === 'select') { act.textContent = '🔧 TUNEN'; act.disabled = false; act.classList.remove('buy'); }
    else { act.textContent = '✓ DEIN RENNAUTO'; act.disabled = true; act.classList.remove('buy'); }
    const drv = $('.sr-drive');
    drv.classList.toggle('hidden', !(owned && stage === 'select'));
    drv.classList.toggle('chosen', isChosen);
    drv.textContent = isChosen ? '✓ AUSGEWÄHLT · ZURÜCK ZUM START' : '🏁 DIESES AUTO FAHREN';
    $('.sr-tabs').innerHTML = mode === 'shop' ? '' : TABS.map(([k, n]) => `<button data-tab="${k}" class="${tab === k ? 'active' : ''}">${n}</button>`).join('');
    $('.sr-tabs').classList.toggle('hidden', mode === 'shop');
    const scroll = content.scrollTop;
    content.innerHTML = mode === 'shop' ? tabShop() : ({ paint: tabPaint, rim: tabRim, body: tabBody, susp: tabSusp, perf: tabPerf, setups: tabSetups })[tab]();
    content.scrollTop = loadModel ? 0 : scroll;
    updateSaveBar();
    if (loadModel) showCar(view);
  }

  // ---------- Eingaben (ein Handler für alles) ----------
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-tab],[data-act]');
    if (!t || !el.contains(t)) return;
    if (t.dataset.tab) { tab = t.dataset.tab; refresh(false); return; }
    const k = t.dataset.k, v = t.dataset.v;
    switch (t.dataset.act) {
      case 'color': set(k, v || null); break;
      case 'finish': set(k, v); if (k === 'paint.f' && v !== 'stock' && !draft.paint.c) { /* Lackart auf Serienfarbe */ } break;
      case 'set': set(k, +v); break;
      case 'toggle': draft[k] = draft[k] ? 0 : 1; break;
      case 'lvup': lvDraft[k] = Math.min(PERF_MAX, (lvDraft[k] || 0) + 1); refresh(false); return;
      case 'lvdown': lvDraft[k] = Math.max(lvSaved[k] || 0, (lvDraft[k] || 0) - 1); refresh(false); return;
      case 'slot': loadSlot(+v); return;
      case 'goto': if (confirmLeave()) goTo(+v); return;
      default: return;
    }
    previewStyle(); refresh(false);
  });
  el.addEventListener('input', e => {
    const t = e.target, k = t.dataset?.k;
    if (!k) return;
    if (t.type === 'color') { set(k, t.value.toLowerCase()); const lab = t.closest('.pick'); if (lab) lab.style.background = t.value; }
    else if (t.type === 'range') { draft[k] = +t.value; const out = el.querySelector(`[data-out="${k}"]`), d = SUSPENSION.find(s => s[0] === k); if (out) out.textContent = `${t.value} ${d[2]}`; }
    previewStyle(); updateSaveBar();
  });
  el.addEventListener('change', e => { if (e.target.type === 'color') refresh(false); });

  // Freier Bereich für das Auto (zwischen Kopfzeile, Info-Karte und Panel) -> Bildmitte dorthin verschieben
  let frame = { cx: .5, cy: .5, w: 1, h: 1 };
  function measure() {
    if (!open) return;
    const W = innerWidth, H = innerHeight;
    const top = $('.sr-top').getBoundingClientRect(), panel = $('.sr-panel').getBoundingClientRect(), info = $('.sr-info').getBoundingClientRect();
    let x0 = 0, x1 = W, y0 = top.bottom, y1 = H;
    if (!panel.height) { y1 = info.top > H * .3 ? info.top : H; }
    else if (panel.top > H * .45) { y1 = Math.min(panel.top, info.top); }
    else { x1 = panel.left; y1 = info.top > H * .4 ? info.top : H; }
    const w = Math.max(80, x1 - x0), h = Math.max(80, y1 - y0);
    frame = { cx: (x0 + x1) / 2 / W, cy: (y0 + y1) / 2 / H, w: w / W, h: h / H };
  }
  function setMode(m, at) {
    if (drive?.car?.parent === scene || (car && car.parent === scene)) scene.remove(car);
    stage = 'select'; drive = null; camBlend = 0; scan.visible = false;
    mode = m; tab = 'paint';
    const l = list();
    view = at !== undefined && l.includes(at) ? at : l.includes(o.chosen()) ? o.chosen() : l[0];
    loadState(); buildRing(); refresh(true);
    el.classList.toggle('shop', mode === 'shop');
  }
  return {
    get open() { return open; },
    get mode() { return mode; },
    setOpen(v, m = 'garage') {
      open = !!v;
      el.classList.toggle('hidden', !open);
      if (open) { ensureEnv(); setMode(m); requestAnimationFrame(measure); setTimeout(measure, 300); }
      if (typeof document !== 'undefined') document.body.classList.toggle('in-showroom', open);
    },
    refresh: () => open && refresh(false),
    resize() { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); requestAnimationFrame(measure); },
    render(dt) {
      idle += dt; clock += dt;
      angle += (targetAngle - angle) * (1 - Math.exp(-dt * 3.2));          // Teller dreht weich zum gewählten Auto
      table.rotation.y = angle;
      if (!dragging && idle > 3) {
        if (stage === 'tune') bayYaw += (1 + Math.sin(clock * .22) * .4 - bayYaw) * (1 - Math.exp(-dt * .8));
        else yaw += (.55 + Math.sin(clock * .25) * .3 - yaw) * (1 - Math.exp(-dt * .8));   // langsames Schwenken
      }
      updateDrive(dt);
      // Licht der Tuning-Box an, sobald ein Auto hineinfährt
      bayPower += ((stage === 'select' ? 0 : 1) - bayPower) * (1 - Math.exp(-dt * 2.5));
      bayLight.intensity = 900 * bayPower; barMat.color.setScalar(bayPower);
      bayNeon.color.setHSL(.53, 1, .2 + .4 * bayPower);
      if (scanT >= 0) { scanT += dt; const v = Math.min(1, scanT / 1.6); scan.visible = v < 1; scan.position.z = -4.6 + 9.2 * v; if (v >= 1) scanT = -1; }
      placeLights(R, R + (bay.position.z - R) * camBlend);
      spot.material.color.setHSL(.53, 1, .55 + Math.sin(clock * 3) * .08);
      discRing.material.color.setHSL(.2, 1, .5 + Math.sin(performance.now() * .002) * .06);
      const W = innerWidth, H = innerHeight, tv = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const fitW = 2.7 / (tv * camera.aspect * frame.w), fitH = 1.25 / (tv * frame.h);
      const d = Math.max(fitW, fitH) * (dist / 9);
      // Kamera: Karussell (vorderes Auto) <-> Tuning-Box, weich gemischt
      const b = ease(camBlend), bz = bay.position.z;
      const pA = new THREE.Vector3(Math.sin(yaw) * d, .75 + Math.sin(pitch) * d, R + Math.cos(yaw) * d);
      const pB = new THREE.Vector3(Math.sin(bayYaw) * d, .75 + Math.sin(pitch) * d, bz + Math.cos(bayYaw) * d);
      camera.position.lerpVectors(pA, pB, b);
      camera.lookAt(0, .7, R + (bz - R) * b);
      camera.setViewOffset(W, H, (.5 - frame.cx) * W, (.5 - frame.cy) * H, W, H);
      const exp = renderer.toneMappingExposure; renderer.toneMappingExposure = 1.05;
      renderer.render(scene, camera);
      renderer.toneMappingExposure = exp;
    },
    _debug: { get stage() { return stage; }, get carObj() { return car; }, get bayZ() { return bay.position.z; }, get draft() { return draft; }, get saved() { return saved; }, get lvDraft() { return lvDraft; }, get view() { return view; }, pendingList, pendingCost, commit, loadSlot }
  };
}
