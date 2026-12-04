// SOUND-ENGINE: alles per Web Audio erzeugt (keine Audiodateien, keine Downloads, keine Lizenzen).
// Motor mit Gängen (Elektroauto: Turbinen-Surren ohne Gänge), Fahrtwind/Reifen, Nitro, Fehlzündungen beim Hochschalten,
// Near-Miss-Whoosh (Stereo), Münze, Belohnungen (Tonhöhe steigt mit Combo), Sprung/Landung, Crash, Busted, Escaped,
// Warnsignal, Menü-Klicks. Ein gemeinsamer Master-Ausgang, den auch die Polizeisirene nutzt (ein Stumm-Schalter für alles).

let ctx = null, master = null, sfxBus = null, noiseBuf = null, muted = false;
const MASTER = 0.85;

function ensure() {
  if (ctx || typeof window === 'undefined') return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = vol();
  // sanfter Limiter gegen Übersteuern bei vielen gleichzeitigen Sounds
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = .004; comp.release.value = .2;
  master.connect(comp); comp.connect(ctx.destination);
  sfxBus = ctx.createGain(); sfxBus.gain.value = 1; sfxBus.connect(master);
  // 2 s weißes Rauschen, für alle Rausch-Sounds wiederverwendet
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}

export function unlockAudio() { ensure(); if (ctx && ctx.state === 'suspended') ctx.resume(); }
export function audioOutput() { ensure(); return ctx ? { ctx, destination: master } : null; }
let calmAudio = false;   // ruhiger Modus: alles leiser, Crash ohne grelle Splitter-Töne
const vol = () => muted ? 0 : MASTER * (calmAudio ? .6 : 1);
export function setMuted(m) { muted = !!m; if (master) master.gain.setTargetAtTime(vol(), ctx.currentTime, .03); }
export function setCalmAudio(b) { calmAudio = !!b; if (master) master.gain.setTargetAtTime(vol(), ctx.currentTime, .05); }
export function isMuted() { return muted; }
export function suspendAudio(hidden) { if (!ctx) return; if (hidden) ctx.suspend(); else if (!muted || true) ctx.resume(); }

// ---------- kleine Bausteine ----------
const now = () => ctx.currentTime;
function env(g, t0, peak, attack, decay) {
  g.gain.cancelScheduledValues(t0); g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
}
function tone(type, f0, f1, dur, vol, { attack = .005, delay = 0, pan = 0, dest = sfxBus } = {}) {
  if (!ensure()) return;
  const t = now() + delay, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  env(g, t, vol, attack, dur);
  let out = g;
  if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; }
  o.connect(g); out.connect(dest);
  o.start(t); o.stop(t + attack + dur + .05);
}
function noise(dur, vol, { type = 'bandpass', f0 = 1000, f1 = f0, q = 1, attack = .005, delay = 0, pan = 0, dest = sfxBus } = {}) {
  if (!ensure()) return;
  const t = now() + delay, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; s.loop = true;
  f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  env(g, t, vol, attack, dur);
  let out = g;
  if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; }
  s.connect(f); f.connect(g); out.connect(dest);
  s.start(t, Math.random() * 1.5); s.stop(t + attack + dur + .05);
}

// ---------- Motor ----------
// Gangtabelle als Anteil der Höchstgeschwindigkeit
const GEARS = [0, .16, .3, .44, .58, .73, .88, 1.08];
let engine = null;
function buildEngine() {
  if (engine || !ensure()) return engine;
  const out = ctx.createGain(); out.gain.value = 0; out.connect(master);
  // Verbrenner: Sägezahn (Grundton) + Rechteck eine Oktave tiefer + leicht verstimmter Sägezahn, Tiefpass folgt der Drehzahl
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 3.5;
  const shaper = ctx.createWaveShaper();
  const curve = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; curve[i] = Math.tanh(x * 2.4); } shaper.curve = curve;
  const comb = ctx.createGain(); comb.gain.value = .5;
  const o1 = ctx.createOscillator(); o1.type = 'sawtooth';
  const o2 = ctx.createOscillator(); o2.type = 'square';
  const o3 = ctx.createOscillator(); o3.type = 'sawtooth';
  const g1 = ctx.createGain(); g1.gain.value = .5; const g2 = ctx.createGain(); g2.gain.value = .35; const g3 = ctx.createGain(); g3.gain.value = .25;
  o1.connect(g1); o2.connect(g2); o3.connect(g3); g1.connect(comb); g2.connect(comb); g3.connect(comb);
  comb.connect(shaper); shaper.connect(lp);
  // Blubbern: Lautstärke im Takt der Zündungen modulieren (V8-Bollern, Boxer-Brabbeln)
  const am = ctx.createGain(); am.gain.value = 1;
  const lfo = ctx.createOscillator(); lfo.type = 'sine'; const lfoG = ctx.createGain(); lfoG.gain.value = 0; lfo.connect(lfoG); lfoG.connect(am.gain);
  const iceGain = ctx.createGain(); iceGain.gain.value = 1; lp.connect(am); am.connect(iceGain); iceGain.connect(out);
  // Kompressor-Heulen (Drag)
  const sc = ctx.createOscillator(); sc.type = 'triangle'; const scg = ctx.createGain(); scg.gain.value = 0; sc.connect(scg); scg.connect(out);
  // Turbo-Pfeifen (nur Autos mit Turbo)
  const tb = ctx.createOscillator(); tb.type = 'sine';
  const tbg = ctx.createGain(); tbg.gain.value = 0; tb.connect(tbg); tbg.connect(out);
  // Elektro: zwei Sinus-Töne (Motor-Surren) + leises Inverter-Pfeifen
  const e1 = ctx.createOscillator(); e1.type = 'sine';
  const e2 = ctx.createOscillator(); e2.type = 'triangle';
  const eg = ctx.createGain(); eg.gain.value = 0; const eg2 = ctx.createGain(); eg2.gain.value = .25;
  e1.connect(eg); e2.connect(eg2); eg2.connect(eg); eg.connect(out);
  // Fahrtwind + Reifenabrollen: Rauschen, lauter mit Tempo
  const wind = ctx.createBufferSource(); wind.buffer = noiseBuf; wind.loop = true;
  const wf = ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.Q.value = .6; wf.frequency.value = 600;
  const wg = ctx.createGain(); wg.gain.value = 0;
  wind.connect(wf); wf.connect(wg); wg.connect(master);
  // Nitro-Fauchen
  const nitro = ctx.createBufferSource(); nitro.buffer = noiseBuf; nitro.loop = true;
  const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.Q.value = 1.4; nf.frequency.value = 900;
  const ng = ctx.createGain(); ng.gain.value = 0;
  nitro.connect(nf); nf.connect(ng); ng.connect(master);
  [o1, o2, o3, e1, e2, wind, nitro, tb, lfo, sc].forEach(n => n.start());
  engine = { shaper, g1, g2, g3, tb, tbg, am, lfo, lfoG, sc, scg, P: null, lastR: 0, gearT: [], profileKey: '', out, lp, o1, o2, o3, iceGain, e1, e2, eg, wg, wf, ng, nf, gear: 1, rpm: 900, electric: false, lastBoost: false };
  return engine;
}

// Jeden Frame: speed in km/h, topSpeed = Höchstgeschwindigkeit des Autos, boost = Nitro aktiv, running = Rennen läuft
// Motor-Charakter je Auto. pitch: Tonhöhe, sub: Bass-Anteil, bright: Filter, grit: Verzerrung, turbo: Pfeifen, pops: Fehlzündungen, smooth: weniger Rauheit
// Motor-Charakter je Auto (Reihenfolge wie cars in main.js).
// cyl: Zylinder (Zündfrequenz) · idle/red: Leerlauf/Drehzahlgrenze · gears: Gänge · harm: Oberton-Verhältnis · lump/lumpRate: Blubbern (Tiefe, Takt je Zündung)
// sub: Bass · bright: Helligkeit · grit: Verzerrung · q: Ansaug-Resonanz · turbo/bov: Turbo-Pfeifen / Abblasventil · whine: Kompressor · pops/crackle: Fehlzündungen beim Schalten / Gaswegnehmen
export const ENGINE_PROFILES = [
  { name: 'Biturbo-V8',        cyl: 8,  idle: 1000, red: 8500, gears: 7, harm: 2.0,  lump: .08, lumpRate: .5,  sub: .3,  bright: 1.25, grit: 2.6, q: 4,   turbo: .55, bov: .6, whine: 0,  pops: 1.0, crackle: .7,  smooth: 0 },   // HYPERCAR
  { name: 'Sauger-4-Zylinder', cyl: 4,  idle: 1100, red: 9200, gears: 6, harm: 2.0,  lump: .05, lumpRate: .5,  sub: .14, bright: 1.45, grit: 2.2, q: 6.5, turbo: 0,   bov: 0,  whine: 0,  pops: .7,  crackle: .4,  smooth: 0 },   // TRACK DAY
  { name: 'Boxer-6',           cyl: 6,  idle: 950,  red: 8800, gears: 7, harm: 1.5,  lump: .14, lumpRate: .5,  sub: .25, bright: 1.3,  grit: 2.0, q: 5,   turbo: 0,   bov: 0,  whine: 0,  pops: .8,  crackle: .5,  smooth: .2 },  // MID ENGINE
  { name: 'Reihen-6 Turbo',    cyl: 6,  idle: 850,  red: 7500, gears: 6, harm: 1.5,  lump: .04, lumpRate: .5,  sub: .3,  bright: 1.0,  grit: 2.5, q: 3.5, turbo: .95, bov: 1,  whine: 0,  pops: 1.2, crackle: .9,  smooth: 0 },   // WIDEBODY
  { name: 'Crossplane-V8',     cyl: 8,  idle: 750,  red: 6200, gears: 4, harm: 1.25, lump: .55, lumpRate: .25, sub: .65, bright: .7,  grit: 3.6, q: 2.5, turbo: 0,   bov: 0,  whine: 0,  pops: 1.4, crackle: 1.3, smooth: 0 },   // CLASSIC V8
  { name: 'Elektro',           cyl: 0,  idle: 0,    red: 16000, gears: 1, harm: 2,   lump: 0,   lumpRate: 1,   sub: 0,   bright: 1,    grit: 1,   q: 1,   turbo: 0,   bov: 0,  whine: 0,  pops: 0,   crackle: 0,   smooth: 1 },   // ELECTRIC
  { name: 'V12',               cyl: 12, idle: 900,  red: 8000, gears: 8, harm: 3.0,  lump: 0,   lumpRate: 1,   sub: .18, bright: 1.4,  grit: 1.6, q: 3,   turbo: 0,   bov: 0,  whine: 0,  pops: .4,  crackle: .3,  smooth: .6 },  // V12 GRAND
  { name: 'Sauger-Boxer-6',    cyl: 6,  idle: 900,  red: 9000, gears: 7, harm: 1.5,  lump: .2,  lumpRate: .5,  sub: .22, bright: 1.35, grit: 2.2, q: 5.5, turbo: 0,   bov: 0,  whine: 0,  pops: .9,  crackle: .6,  smooth: .3 },  // TARGA
  { name: 'Boxer-4 Turbo',     cyl: 4,  idle: 1000, red: 7500, gears: 6, harm: 1.5,  lump: .38, lumpRate: .5,  sub: .3,  bright: 1.0,  grit: 3.2, q: 3.5, turbo: 1,   bov: .9, whine: 0,  pops: 2.0, crackle: 1.6, smooth: 0 },   // RALLY (Anti-Lag)
  { name: 'V8 Biturbo',        cyl: 8,  idle: 800,  red: 7200, gears: 8, harm: 1.25, lump: .3,  lumpRate: .25, sub: .45, bright: .95, grit: 2.9, q: 3,   turbo: .4,  bov: .3, whine: 0,  pops: 1.0, crackle: .8,  smooth: 0 },   // SUPER SALOON
  { name: 'Big-Block Kompressor', cyl: 8, idle: 700, red: 6500, gears: 3, harm: 1.25, lump: .7,  lumpRate: .25, sub: .75, bright: .8,  grit: 4.0, q: 2.2, turbo: 0,   bov: 0,  whine: 1,  pops: 2.0, crackle: 1.4, smooth: 0 },   // DRAG COUPE
  { name: '3-Zylinder Turbo',  cyl: 3,  idle: 950,  red: 6800, gears: 6, harm: 1.5,  lump: .28, lumpRate: .667, sub: .16, bright: 1.1, grit: 2.3, q: 4,   turbo: .65, bov: .6, whine: 0,  pops: .9,  crackle: .6,  smooth: 0 }    // POCKET ROCKET
];
let popScale = 1;
function applyProfile(e, p, key) {
  if (e.profileKey === key) return;
  e.profileKey = key;
  const curve = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; curve[i] = Math.tanh(x * p.grit); } e.shaper.curve = curve;
  e.g2.gain.value = p.sub; e.g3.gain.value = .25 * (1 - p.smooth * .7); e.g1.gain.value = .5;
  e.lp.Q.value = p.q ?? 3.5;
  const d = (p.lump || 0) / 2; e.am.gain.value = 1 - d; e.lfoG.gain.value = d;
  // Schaltpunkte: n Gänge, untere Gänge kürzer
  const n = Math.max(1, p.gears || 7); e.gearT = [0]; for (let k = 1; k <= n; k++) e.gearT.push(k === n ? 9 : Math.pow(k / n, 1.15));
  e.gear = 1; e.P = p;
  popScale = p.pops;
}

export function updateEngine({ speed, topSpeed, boost, running, electric, character = 1, profile = null, profileKey = '' }) {
  if (!ctx) return;
  const e = buildEngine(); if (!e) return;
  const t = now();
  const P = profile || { pitch: character, sub: .35, bright: 1, grit: 2.4, turbo: 0, pops: 1, smooth: 0 };
  applyProfile(e, P, profileKey || JSON.stringify(P));
  e.electric = electric;
  const r = Math.max(0, Math.min(1.05, speed / Math.max(1, topSpeed)));
  const idle = P.idle || 900, red = P.red || 7200, G = e.gearT.length ? e.gearT : [0, 1, 9], last = G.length - 1;
  // Gang bestimmen (mit Hysterese)
  while (e.gear < last && r > G[e.gear]) { e.gear++; if (running && !electric) shiftPop(boost, P); }
  while (e.gear > 1 && r < G[e.gear - 1] - .03) e.gear--;
  const lo = G[e.gear - 1], hi = Math.min(1.05, G[e.gear]);
  const frac = Math.max(0, Math.min(1, (r - lo) / Math.max(.01, hi - lo)));
  const drop = red * (.5 + .04 * Math.min(8, G.length - 1));          // Drehzahl nach dem Hochschalten (wenige Gänge = großer Sprung)
  const targetRpm = running ? (e.gear === 1 ? idle + frac * (red - idle) : drop + frac * (red - drop)) * (boost ? 1.04 : 1) : idle;
  e.rpm += (targetRpm - e.rpm) * .22;
  const load = running ? (boost ? 1 : .75) : .35;
  // Gaswegnehmen: Fehlzündungen (Blubbern im Schiebebetrieb)
  if (running && !electric && !boost && P.crackle && e.rpm > red * .45 && r < e.lastR - .0006 && Math.random() < .04 * P.crackle) noise(.04, Math.min(.5, .14 * P.crackle), { type: 'lowpass', f0: 2200, f1: 400, q: .7 });
  e.lastR = r;
  if (!electric) {
    // Zündfrequenz: rpm/60 * Zylinder/2 (Viertakt); Grundton eine Oktave tiefer für Bass
    const cyl = P.cyl || 8, fire = e.rpm / 60 * cyl / 2, f = fire * (cyl >= 8 ? .5 : cyl >= 6 ? .66 : 1);   // wenige Zylinder: höherer Grundton (sonst auf Handy-Lautsprechern unhörbar)
    e.o1.frequency.setTargetAtTime(f, t, .03);
    e.o2.frequency.setTargetAtTime(f * .5, t, .03);
    e.o3.frequency.setTargetAtTime(f * (P.harm || 1.5) * 1.004, t, .03);
    e.lfo.frequency.setTargetAtTime(Math.max(4, fire * (P.lumpRate || .5)), t, .03);
    e.sc.frequency.setTargetAtTime(e.rpm / 60 * 11, t, .05);
    e.scg.gain.setTargetAtTime(running && P.whine ? P.whine * .035 * (boost ? 1.3 : .8) * Math.min(1, e.rpm / 3000) : 0, t, .08);
    e.lp.frequency.setTargetAtTime((300 + e.rpm * .32 * (boost ? 1.4 : 1)) * P.bright, t, .05);
    e.tb.frequency.setTargetAtTime(1800 + e.rpm * .45, t, .05);
    e.tbg.gain.setTargetAtTime(running ? P.turbo * .05 * (boost ? 1 : .45) * Math.min(1, e.rpm / 5000) : 0, t, .12);
    e.iceGain.gain.setTargetAtTime(1, t, .1);
    e.eg.gain.setTargetAtTime(0, t, .1);
  } else {
    e.scg.gain.setTargetAtTime(0, t, .1);
    const f = 120 + r * 1500;
    e.e1.frequency.setTargetAtTime(f, t, .05);
    e.e2.frequency.setTargetAtTime(f * 2.02 + 900, t, .05);
    e.iceGain.gain.setTargetAtTime(0, t, .1);
    e.eg.gain.setTargetAtTime(.5, t, .1);
    e.tbg.gain.setTargetAtTime(0, t, .1);
  }
  e.out.gain.setTargetAtTime(running ? .11 * load + .02 : 0, t, running ? .08 : .35);
  e.wg.gain.setTargetAtTime(running ? Math.min(.16, r * r * .2) : 0, t, .2);
  e.wf.frequency.setTargetAtTime(400 + r * 1400, t, .2);
  e.ng.gain.setTargetAtTime(running && boost ? (electric ? .06 : .1) : 0, t, boost ? .05 : .15);
  e.nf.frequency.setTargetAtTime(electric ? 2600 : 700 + r * 500, t, .1);
  if (running && boost && !e.lastBoost) nitroKick(electric);
  e.lastBoost = running && boost;
}

function shiftPop(boost, P = {}) {
  // kurze Unterbrechung + Fehlzündung (bei Nitro kräftiger); Turbo: Abblasventil "Pssh"
  if (!engine) return;
  const t = now();
  engine.out.gain.setValueAtTime(engine.out.gain.value * .35, t);
  if (P.bov) noise(.22, Math.min(.3, .16 * P.bov), { type: 'bandpass', f0: 3200, f1: 1400, q: 1.2 });
  if (popScale <= 0) return;
  noise(.07, Math.min(.8, (boost ? .5 : .22) * popScale), { type: 'lowpass', f0: 1800, f1: 300, q: .8, delay: .02 });
  if (boost || popScale > 1.5) noise(.06, Math.min(.6, .35 * popScale), { type: 'lowpass', f0: 1500, f1: 250, delay: .11 });
}
function nitroKick(electric) {
  if (electric) { tone('sine', 300, 2400, .45, .18); noise(.5, .18, { f0: 1200, f1: 5000, q: 2 }); return; }
  noise(.55, .35, { type: 'bandpass', f0: 400, f1: 2600, q: .9, attack: .02 });
  tone('sawtooth', 90, 55, .4, .2);
}

// ---------- Ereignisse ----------
export const sfx = {
  click() { tone('triangle', 1800, 1200, .05, .12); },
  start() { tone('sawtooth', 70, 140, .5, .22, { attack: .05 }); noise(.6, .15, { type: 'lowpass', f0: 300, f1: 1400, attack: .1 }); },
  nearMiss(side = 0) { noise(.38, .55, { f0: 2600, f1: 380, q: 1.6, attack: .02, pan: Math.max(-1, Math.min(1, side)) * .85 }); },
  passBy(side = 0) { noise(.3, .2, { f0: 1500, f1: 300, q: 1.2, attack: .03, pan: side * .7 }); },
  coin() { tone('sine', 1318, 1318, .09, .22); tone('sine', 1760, 1760, .22, .22, { delay: .07 }); },
  reward(combo = 1) {
    const base = 520 * Math.pow(1.1225, Math.min(8, combo - 1) * 2);   // je Combo-Stufe ein Ganzton höher
    tone('triangle', base, base, .08, .14); tone('triangle', base * 1.5, base * 1.5, .14, .14, { delay: .06 });
  },
  jump() { noise(.35, .3, { f0: 400, f1: 2200, q: 1.1, attack: .03 }); tone('sine', 180, 420, .25, .12); },
  land() { tone('sine', 95, 45, .25, .45); noise(.15, .25, { type: 'lowpass', f0: 900, f1: 200 }); },
  airPass() { tone('triangle', 660, 660, .1, .16); tone('triangle', 990, 990, .1, .16, { delay: .08 }); tone('triangle', 1320, 1320, .22, .16, { delay: .16 }); },
  crash() {
    noise(1.2, .9, { type: 'lowpass', f0: 4000, f1: 200, q: .7, attack: .003 });
    tone('sine', 110, 30, .6, .8, { attack: .003 });
    noise(.25, .5, { type: 'highpass', f0: 3000, f1: 3000, q: .5, delay: .02 });
    if (!calmAudio) for (let i = 0; i < 7; i++) tone('sine', 2500 + Math.random() * 4000, 2000 + Math.random() * 3000, .12 + Math.random() * .2, .05, { delay: .05 + Math.random() * .5, pan: Math.random() * 2 - 1 });
  },
  busted() {
    noise(.5, .5, { type: 'lowpass', f0: 2500, f1: 200, attack: .003 });   // Reifen/Stopp
    tone('square', 147, 147, .35, .18, { delay: .25 }); tone('square', 139, 139, .7, .18, { delay: .65 });
    tone('square', 73, 73, .7, .14, { delay: .65 });
  },
  escaped() { [523, 659, 784, 1047].forEach((f, i) => tone('triangle', f, f, i === 3 ? .4 : .12, .17, { delay: i * .09 })); },
  warning() { for (let i = 0; i < 3; i++) { tone('square', 880, 880, .1, .09, { delay: i * .24 }); tone('square', 660, 660, .1, .09, { delay: i * .24 + .12 }); } },
  starUp() { tone('sawtooth', 440, 880, .25, .1); }
};
export function _engineState() { return engine && { gear: engine.gear, rpm: engine.rpm, freq: engine.o1.frequency.value }; }

// ---------- MUSIK: erzeugter Synthwave-Loop (eigene Akkordfolge, keine fremden Melodien) ----------
// Stufen: 0 = Menü (Flächen + Arpeggio leise), 1 = Rennen (+ Drums + Bass), 2 = Verfolgung ab 3 Sternen (+ schnellere Hi-Hats, offener Filter)
const BPM = 112, STEP = 60 / BPM / 4;                         // 16tel
const CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];   // Am – F – C – G (MIDI)
const midi = n => 440 * Math.pow(2, (n - 69) / 12);
let music = null, musicOn = true, musicLevel = 0, musicTimer = null;
function buildMusic() {
  if (music || !ensure()) return music;
  const bus = ctx.createGain(); bus.gain.value = 0; bus.connect(master);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; lp.Q.value = .7; lp.connect(bus);
  music = { bus, lp, step: 0, next: 0 };
  return music;
}
function mNote(type, f, t, dur, vol, dest, { attack = .01, detune = 0 } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = f; o.detune.value = detune;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + attack + dur);
  o.connect(g); g.connect(dest); o.start(t); o.stop(t + attack + dur + .05);
}
function mNoise(t, dur, vol, type, freq, dest) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; f.type = type; f.frequency.value = freq;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(dest); s.start(t, Math.random()); s.stop(t + dur + .02);
}
function scheduleStep(i, t) {
  const m = music, bar = Math.floor(i / 16) % 4, s = i % 16, chord = CHORDS[bar];
  // Flächen: am Taktanfang, zwei verstimmte Sägezähne je Akkordton
  if (s === 0) for (const n of chord) { mNote('sawtooth', midi(n), t, STEP * 15, .035, m.lp, { attack: .25, detune: -8 }); mNote('sawtooth', midi(n), t, STEP * 15, .035, m.lp, { attack: .25, detune: 8 }); }
  // Arpeggio: 16tel über die Akkordtöne + Oktave
  const arp = [0, 1, 2, 1, 0, 2, 1, 2][s % 8], oct = s >= 8 ? 12 : 0;
  mNote('square', midi(chord[arp] + 12 + oct), t, STEP * .8, musicLevel ? .03 : .02, m.lp);
  if (musicLevel >= 1) {
    // Bass: Achtel auf dem Grundton
    if (s % 2 === 0) mNote('sawtooth', midi(chord[0] - 24), t, STEP * 1.6, .11, m.lp, { attack: .005 });
    // Drums: Kick auf 1/5/9/13, Snare auf 5/13, Hi-Hats
    if (s % 4 === 0) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .14); g.gain.setValueAtTime(.45, t); g.gain.exponentialRampToValueAtTime(0.0001, t + .3); o.connect(g); g.connect(m.bus); o.start(t); o.stop(t + .32); }
    if (s === 4 || s === 12) mNoise(t, .18, .22, 'bandpass', 1800, m.bus);
    if (s % 2 === 1 || (musicLevel >= 2)) mNoise(t, .04, musicLevel >= 2 ? .07 : .05, 'highpass', 7000, m.bus);
  }
}
function musicTick() {
  if (!music || !ctx) return;
  while (music.next < ctx.currentTime + .12) {
    if (music.next < ctx.currentTime - .05) music.next = ctx.currentTime + .02;    // nach Pause/Hintergrund neu einsetzen
    scheduleStep(music.step++, music.next);
    music.next += STEP;
  }
}
export function startMusic() {
  if (!buildMusic()) return;
  if (!musicTimer) { music.next = ctx.currentTime + .05; musicTimer = setInterval(musicTick, 25); }
  setMusicLevel(musicLevel);
}
export function setMusicLevel(level) {
  musicLevel = level;
  if (!music) return;
  const t = now();
  music.bus.gain.setTargetAtTime(musicOn ? [.32, .42, .48][level] : 0, t, .4);
  music.lp.frequency.setTargetAtTime([1100, 2200, 4200][level], t, .6);
}
export function setMusicEnabled(on) { musicOn = !!on; if (music) setMusicLevel(musicLevel); }
export function _musicTick() { musicTick(); }

// ---------- Wetter ----------
let rainNode = null;
export function setRain(level) {
  if (!ensure()) return;
  if (!rainNode) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7000;
    const g = ctx.createGain(); g.gain.value = 0;
    src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master); src.start();
    rainNode = g;
  }
  rainNode.gain.setTargetAtTime(level * .09, now(), .8);
}
export function thunder() {
  if (!ensure()) return;
  noise(2.8, .7, { type: 'lowpass', f0: 420, f1: 60, q: .6, attack: .05 });
  noise(.5, .35, { type: 'lowpass', f0: 1600, f1: 200, q: .5 });
  tone('sine', 55, 32, 2.2, .35, { attack: .08 });
}
