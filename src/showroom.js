// SHOWROOM-GARAGE: eigene 3D-Halle (eigene Szene + Kamera), Autos durchblättern, drehen/zoomen,
// optisches Tuning (Lack, Felgen, Spoiler, Tieferlegung, Neon, Tönung, Streifen, Bremssättel) und Leistungs-Tuning.
// Das Rennen und die Straße werden nicht berührt; gerendert wird nur, solange die Garage offen ist.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PAINTS, RIMS, OPTICS, applyCarStyle } from './garageStyle.js';

export function createShowroom(o) {
  // o: { renderer, cars, loadCarModel, db, credits(), spend(n), isOwned(i), buyCar(i), chosen(), choose(i),
  //      onStyleChanged(i, style), tuningEl, renderTuning(), getUpgrade(i,k), message(s), sfx }
  const { renderer, cars } = o;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x06080c);
  scene.fog = new THREE.Fog(0x06080c, 16, 42);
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
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 72), new THREE.MeshStandardMaterial({ color: 0x0d1015, roughness: .3, metalness: .5 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const grid = new THREE.GridHelper(60, 40, 0x1f2a38, 0x131a23); grid.position.y = .003; scene.add(grid);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(22, 22, 13, 64, 1, true), new THREE.MeshStandardMaterial({ color: 0x0a0d12, roughness: .9, side: THREE.BackSide }));
  wall.position.y = 6.5; scene.add(wall);
  const neonA = new THREE.MeshBasicMaterial({ color: 0xd9ff3f }), neonB = new THREE.MeshBasicMaterial({ color: 0x31c8ff });
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, strip = new THREE.Mesh(new THREE.BoxGeometry(.12, 7, .12), i % 2 ? neonA : neonB);
    strip.position.set(Math.sin(a) * 21.7, 4.2, Math.cos(a) * 21.7); scene.add(strip);
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(21.6, .06, 6, 160), neonB); ring.rotation.x = Math.PI / 2; ring.position.y = .6; scene.add(ring);
  for (const x of [-4.5, 0, 4.5]) { const panel = new THREE.Mesh(new THREE.BoxGeometry(2.4, .08, 11), new THREE.MeshBasicMaterial({ color: 0xf2f6ff })); panel.position.set(x, 9.5, 0); scene.add(panel); }
  // Drehscheibe
  const table = new THREE.Group(); scene.add(table);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.55, .14, 72), new THREE.MeshStandardMaterial({ color: 0x14181f, roughness: .25, metalness: .85 }));
  disc.position.y = .07; disc.receiveShadow = true; disc.castShadow = true; table.add(disc);
  const discRing = new THREE.Mesh(new THREE.TorusGeometry(3.47, .035, 8, 120), neonA); discRing.rotation.x = Math.PI / 2; discRing.position.y = .15; table.add(discRing);
  const carSlot = new THREE.Group(); carSlot.position.y = .14; table.add(carSlot);
  // Licht
  scene.add(new THREE.HemisphereLight(0x9fb3c8, 0x0a0a0a, .5));
  const key = new THREE.SpotLight(0xffffff, 520, 40, .55, .6, 1.5); key.position.set(6, 10, 7); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0004; scene.add(key);
  const rim = new THREE.SpotLight(0x7fcfff, 380, 40, .6, .7, 1.5); rim.position.set(-8, 6, -7); scene.add(rim);
  const front = new THREE.SpotLight(0xffe9c8, 260, 30, .6, .8, 1.5); front.position.set(-3, 4, 9); scene.add(front);
  [key, rim, front].forEach(l => { l.target.position.set(0, .6, 0); scene.add(l.target); });

  // ---------- Kamera-Steuerung ----------
  let yaw = .7, pitch = .2, dist = 9, spin = 0, dragging = false, lastX = 0, lastY = 0, idle = 0, pinch = 0;
  const onDown = e => { if (!open || e.target.closest?.('.sr-panel, .sr-top, .sr-bottom')) return; dragging = true; lastX = e.clientX; lastY = e.clientY; idle = 0; };
  const onMove = e => { if (!dragging) return; spin += (e.clientX - lastX) * .008; pitch = THREE.MathUtils.clamp(pitch + (e.clientY - lastY) * .004, .05, .55); lastX = e.clientX; lastY = e.clientY; };
  const onUp = () => { dragging = false; };
  const onWheel = e => { if (!open || e.target.closest?.('.sr-panel')) return; dist = THREE.MathUtils.clamp(dist + e.deltaY * .006, 5.5, 13); };
  const onTouch = e => { if (!open || e.touches.length !== 2) { pinch = 0; return; } const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (pinch) dist = THREE.MathUtils.clamp(dist - (d - pinch) * .02, 5.5, 13); pinch = d; };
  if (typeof window !== 'undefined') {
    window.addEventListener('pointerdown', onDown); window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
    window.addEventListener('wheel', onWheel, { passive: true }); window.addEventListener('touchmove', onTouch, { passive: true });
  }

  // ---------- Auto laden ----------
  let open = false, view = 0, car = null, loadToken = 0, tab = 'paint';
  const styles = () => o.db.get('carStyle', {}) || {};
  const owns = () => o.db.get('customsOwned', {}) || {};
  async function showCar(i) {
    const token = ++loadToken;
    const model = await o.loadCarModel(i);
    if (token !== loadToken) return;
    const g = new THREE.Group(); g.add(model);
    g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    applyCarStyle(g, styles()[i] || {});
    if (car) carSlot.remove(car);
    car = g; carSlot.add(car);
    car.scale.setScalar(.001); car.userData.pop = 0;
  }

  // ---------- UI ----------
  const el = document.createElement('div');
  el.id = 'showroom'; el.className = 'showroom hidden';
  el.innerHTML = `
    <div class="sr-top"><button class="sr-back">← ZURÜCK</button><div class="sr-title"><small>YOUR COLLECTION</small><b>GARAGE</b></div><div class="sr-credits"><small>CREDITS</small><b></b></div></div>
    <div class="sr-bottom">
      <button class="sr-prev">◀</button>
      <div class="sr-info"><small class="sr-idx"></small><h2 class="sr-name"></h2><div class="sr-stats"></div><button class="sr-action"></button></div>
      <button class="sr-next">▶</button>
    </div>
    <div class="sr-panel">
      <div class="sr-tabs"><button data-tab="paint">LACK</button><button data-tab="rim">FELGEN</button><button data-tab="optic">OPTIK</button><button data-tab="perf">LEISTUNG</button></div>
      <div class="sr-content"></div>
      <div class="sr-perf"></div>
    </div>
    <div class="sr-hint">ZIEHEN ZUM DREHEN · MAUSRAD / ZWEI FINGER ZUM ZOOMEN</div>`;
  document.getElementById('hud').appendChild(el);
  const $ = s => el.querySelector(s);
  $('.sr-perf').appendChild(o.tuningEl);                           // vorhandene Tuning-Liste wird hierher verschoben (nicht kopiert)
  $('.sr-back').onclick = () => o.onClose?.();
  $('.sr-prev').onclick = () => { view = (view + cars.length - 1) % cars.length; refresh(true); };
  $('.sr-next').onclick = () => { view = (view + 1) % cars.length; refresh(true); };
  el.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; refresh(false); });
  $('.sr-action').onclick = () => {
    if (o.isOwned(view)) { o.choose(view); o.message(cars[view][0] + ' AUSGEWÄHLT'); }
    else if (o.buyCar(view)) { o.message(cars[view][0] + ' GEKAUFT'); o.sfx?.escaped(); }
    else o.message('Nicht genug Credits');
    refresh(false);
  };

  const bar = (label, v) => `<div class="sr-stat"><small>${label}</small><i><b style="width:${Math.round(Math.min(1, v) * 100)}%"></b></i></div>`;
  function optionGrid(key, items, current, prefix, swatch) {
    const own = owns();
    return items.map((it, i) => {
      const id = prefix + i, have = i === 0 || own[id], sel = (current || 0) === i;
      return `<button class="sw${sel ? ' sel' : ''}" data-k="${key}" data-i="${i}" data-id="${id}" data-price="${it.price ?? it[1]}">${swatch ? swatch(it, i) : ''}<span>${it.name ?? it[0]}</span><small>${sel ? 'AKTIV' : have ? 'BESITZ' : (it.price ?? it[1]) + ' CR'}</small></button>`;
    }).join('');
  }
  const colorDot = it => `<i style="background:${it.color !== undefined ? '#' + it.color.toString(16).padStart(6, '0') : 'linear-gradient(135deg,#777,#1a1a1a)'}"></i>`;

  function refresh(loadModel) {
    const c = cars[view], owned = o.isOwned(view), isChosen = o.chosen() === view, st = styles()[view] || {};
    $('.sr-credits b').textContent = o.credits().toLocaleString('de-DE');
    $('.sr-idx').textContent = `${view + 1} / ${cars.length}` + (isChosen ? ' · DEIN AUTO' : owned ? ' · IN DEINER GARAGE' : ' · GESPERRT');
    $('.sr-name').textContent = c[0];
    const eng = o.getUpgrade(view, 'engine'), nit = o.getUpgrade(view, 'nitro'), han = o.getUpgrade(view, 'handling'), brk = o.getUpgrade(view, 'brakes');
    $('.sr-stats').innerHTML = bar(`TEMPO ${Math.round(c[3] * (190 + eng * 3))} KM/H`, (c[3] * (190 + eng * 3)) / 340) + bar(`NITRO ${Math.round(c[3] * (280 + eng * 5))} KM/H`, (c[3] * (280 + eng * 5)) / 500) + bar('HANDLING', (9 + han * .45) / 11.25) + bar('BREMSEN', (105 + brk * 13) / 170);
    const act = $('.sr-action');
    act.textContent = isChosen ? '✓ AUSGEWÄHLT' : owned ? 'AUSWÄHLEN' : `KAUFEN · ${c[2].toLocaleString('de-DE')} CR`;
    act.disabled = isChosen; act.classList.toggle('buy', !owned);
    el.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    const content = $('.sr-content'), perf = $('.sr-perf');
    perf.classList.toggle('hidden', tab !== 'perf');
    if (!owned) content.innerHTML = `<p class="sr-lock">🔒 Kaufe dieses Auto, um es zu tunen.</p>`;
    else if (tab === 'paint') content.innerHTML = `<h3>LACKIERUNG</h3><div class="swatches">${optionGrid('paint', PAINTS, st.paint, 'p', colorDot)}</div>`;
    else if (tab === 'rim') content.innerHTML = `<h3>FELGEN</h3><div class="swatches">${optionGrid('rim', RIMS, st.rim, 'r', colorDot)}</div>`;
    else if (tab === 'optic') content.innerHTML = Object.entries(OPTICS).map(([k, d]) => `<h3>${d.label}</h3><div class="swatches opt">${optionGrid(k, d.items, st[k], k)}</div>`).join('');
    else content.innerHTML = isChosen ? '<h3>LEISTUNGS-TUNING</h3>' : `<p class="sr-lock">Wähle dieses Auto aus, um Motor, Nitro, Handling und Bremsen zu verbessern.</p>`;
    if (tab === 'perf') { perf.classList.toggle('hidden', !isChosen || !owned); if (isChosen) o.renderTuning(); }
    content.querySelectorAll('.sw').forEach(b => b.onclick = () => pickOption(b.dataset.k, +b.dataset.i, b.dataset.id, +b.dataset.price));
    if (loadModel) showCar(view);
  }

  function pickOption(key, i, id, price) {
    const own = owns();
    if (i > 0 && !own[id]) {
      if (!o.spend(price)) { o.message('Nicht genug Credits'); return; }
      own[id] = true; o.db.set('customsOwned', own); o.sfx?.coin();
    }
    const all = styles(); all[view] = Object.assign({}, all[view], { [key]: i }); o.db.set('carStyle', all);
    if (car) applyCarStyle(car, all[view]);
    o.onStyleChanged?.(view, all[view]);
    refresh(false);
  }

  // Freier Bereich für das Auto (zwischen Kopfzeile, Info-Karte und Panel) -> Bildmitte dorthin verschieben
  let frame = { cx: .5, cy: .5, w: 1, h: 1 };
  function measure() {
    if (!open) return;
    const W = innerWidth, H = innerHeight;
    const top = $('.sr-top').getBoundingClientRect(), panel = $('.sr-panel').getBoundingClientRect(), info = $('.sr-info').getBoundingClientRect();
    let x0 = 0, x1 = W, y0 = top.bottom, y1 = H;
    if (panel.top > H * .45) { y1 = Math.min(panel.top, info.top); }       // Hochformat: Panel unten, Info darüber
    else { x1 = panel.left; y1 = info.top > H * .4 ? info.top : H; }        // Querformat: Panel rechts
    const w = Math.max(80, x1 - x0), h = Math.max(80, y1 - y0);
    frame = { cx: (x0 + x1) / 2 / W, cy: (y0 + y1) / 2 / H, w: w / W, h: h / H };
  }
  return {
    get open() { return open; },
    setOpen(v) {
      open = !!v;
      el.classList.toggle('hidden', !open);
      if (open) { ensureEnv(); view = o.chosen(); tab = 'paint'; refresh(true); requestAnimationFrame(measure); setTimeout(measure, 300); }
      if (typeof document !== 'undefined') document.body.classList.toggle('in-showroom', open);
    },
    refresh: () => open && refresh(false),
    resize() { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); requestAnimationFrame(measure); },
    render(dt) {
      idle += dt;
      if (!dragging && idle > 2.5) spin += dt * .22;
      table.rotation.y = spin;
      if (car && car.userData.pop < 1) { car.userData.pop = Math.min(1, car.userData.pop + dt * 3.5); const e = 1 - Math.pow(1 - car.userData.pop, 3); car.scale.setScalar(.001 + e * .999); }
      discRing.material.color.setHSL(.2, 1, .5 + Math.sin(performance.now() * .002) * .06);
      // Abstand so wählen, dass das Auto (Radius ~2,6 m beim Drehen, Höhe ~1,5 m) in den freien Bereich passt
      const W = innerWidth, H = innerHeight, tv = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const fitW = 2.7 / (tv * camera.aspect * frame.w), fitH = 1.25 / (tv * frame.h);
      const d = Math.max(fitW, fitH) * (dist / 9);
      camera.position.set(Math.sin(yaw) * d, .75 + Math.sin(pitch) * d, Math.cos(yaw) * d);
      camera.lookAt(0, .7, 0);
      // Bildmitte in den freien Bereich schieben (Kamera bleibt auf das Auto gerichtet)
      camera.setViewOffset(W, H, (.5 - frame.cx) * W, (.5 - frame.cy) * H, W, H);
      const exp = renderer.toneMappingExposure; renderer.toneMappingExposure = 1.05;
      renderer.render(scene, camera);
      renderer.toneMappingExposure = exp;
    }
  };
}
