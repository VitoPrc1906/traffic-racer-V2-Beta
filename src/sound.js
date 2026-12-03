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
  master = ctx.createGain(); master.gain.value = muted ? 0 : MASTER;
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
export function setMuted(m) { muted = !!m; if (master) master.gain.setTargetAtTime(muted ? 0 : MASTER, ctx.currentTime, .03); }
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
  const iceGain = ctx.createGain(); iceGain.gain.value = 1; lp.connect(iceGain); iceGain.connect(out);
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
  [o1, o2, o3, e1, e2, wind, nitro].forEach(n => n.start());
  engine = { out, lp, o1, o2, o3, iceGain, e1, e2, eg, wg, wf, ng, nf, gear: 1, rpm: 900, electric: false, lastBoost: false };
  return engine;
}

// Jeden Frame: speed in km/h, topSpeed = Höchstgeschwindigkeit des Autos, boost = Nitro aktiv, running = Rennen läuft
export function updateEngine({ speed, topSpeed, boost, running, electric, character = 1 }) {
  if (!ctx) return;
  const e = buildEngine(); if (!e) return;
  const t = now();
  e.electric = electric;
  const r = Math.max(0, Math.min(1.05, speed / Math.max(1, topSpeed)));
  // Gang bestimmen (mit Hysterese)
  while (e.gear < GEARS.length - 2 && r > GEARS[e.gear + 1]) { e.gear++; if (running && !electric) shiftPop(boost); }
  while (e.gear > 1 && r < GEARS[e.gear] - .03) e.gear--;
  const lo = GEARS[e.gear], hi = GEARS[e.gear + 1];
  const frac = Math.max(0, Math.min(1, (r - lo) / (hi - lo)));
  const targetRpm = running ? (e.gear === 1 ? 1100 + frac * 5600 : 3300 + frac * 3900) * (boost ? 1.06 : 1) : 900;
  e.rpm += (targetRpm - e.rpm) * .22;
  const load = running ? (boost ? 1 : .75) : .35;
  if (!electric) {
    // Zündfrequenz eines 8-Zylinders: rpm/60 * 4; Grundton eine Oktave tiefer für Bass
    const f = e.rpm / 60 * 4 * .5 * character;
    e.o1.frequency.setTargetAtTime(f, t, .03);
    e.o2.frequency.setTargetAtTime(f * .5, t, .03);
    e.o3.frequency.setTargetAtTime(f * 1.505, t, .03);
    e.lp.frequency.setTargetAtTime(300 + e.rpm * .32 * (boost ? 1.4 : 1), t, .05);
    e.iceGain.gain.setTargetAtTime(1, t, .1);
    e.eg.gain.setTargetAtTime(0, t, .1);
  } else {
    const f = 120 + r * 1500;
    e.e1.frequency.setTargetAtTime(f, t, .05);
    e.e2.frequency.setTargetAtTime(f * 2.02 + 900, t, .05);
    e.iceGain.gain.setTargetAtTime(0, t, .1);
    e.eg.gain.setTargetAtTime(.5, t, .1);
  }
  e.out.gain.setTargetAtTime(running ? .11 * load + .02 : 0, t, running ? .08 : .35);
  e.wg.gain.setTargetAtTime(running ? Math.min(.16, r * r * .2) : 0, t, .2);
  e.wf.frequency.setTargetAtTime(400 + r * 1400, t, .2);
  e.ng.gain.setTargetAtTime(running && boost ? (electric ? .06 : .1) : 0, t, boost ? .05 : .15);
  e.nf.frequency.setTargetAtTime(electric ? 2600 : 700 + r * 500, t, .1);
  if (running && boost && !e.lastBoost) nitroKick(electric);
  e.lastBoost = running && boost;
}

function shiftPop(boost) {
  // kurze Unterbrechung + Fehlzündung (bei Nitro kräftiger)
  if (!engine) return;
  const t = now();
  engine.out.gain.setValueAtTime(engine.out.gain.value * .35, t);
  noise(.07, boost ? .5 : .22, { type: 'lowpass', f0: 1800, f1: 300, q: .8, delay: .02 });
  if (boost) noise(.06, .35, { type: 'lowpass', f0: 1500, f1: 250, delay: .11 });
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
    for (let i = 0; i < 7; i++) tone('sine', 2500 + Math.random() * 4000, 2000 + Math.random() * 3000, .12 + Math.random() * .2, .05, { delay: .05 + Math.random() * .5, pan: Math.random() * 2 - 1 });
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
