// TUNING-DATEN: Optik-Einstellungen (Stil v2), Preise, Leistungsteile und die daraus berechneten Fahrwerte.
// Reine Daten/Logik ohne Three.js -> auch in Node testbar.
// Gespeichert: trv_carStyle = { [auto]: Stil v2 } (aktives Setup), trv_carSetups = { [auto]: { active, slots: [Stil, Stil, Stil] } },
//              trv_upgrades = { [auto]: { engine, turbo, gearbox, nitro, weight, handling, brakes } } (je 0..10)

export const FINISHES = {
  stock:    { name: 'SERIE' },
  gloss:    { name: 'GLANZ',    rough: .32, metal: .35, coat: .6 },
  metallic: { name: 'METALLIC', rough: .22, metal: .78, coat: .8 },
  pearl:    { name: 'PERLMUTT', rough: .16, metal: .55, coat: 1, sheen: true },
  matte:    { name: 'MATT',     rough: .82, metal: .12, coat: 0 },
  chrome:   { name: 'CHROM',    rough: .04, metal: 1,   coat: .3 }
};
export const PRESET_COLORS = ['#c4121d', '#ff2d8a', '#ff6a00', '#ffcc00', '#8be000', '#14b86a', '#0b6e74', '#19c8ff',
  '#1d5bff', '#0d1d4a', '#5a1a9e', '#f2f0ea', '#9aa3ad', '#3a3f46', '#111214', '#c99a2e'];
export const RIM_DESIGNS = ['SERIE', 'AERO-SCHEIBE', '5-SPEICHEN', '10-SPEICHEN'];
export const STRIPE_TYPES = ['KEINE', 'DOPPELT', 'BREIT MITTIG'];
export const TINTS = ['AUS', 'LEICHT', 'DUNKEL', 'LIMO'];
export const SPOILERS = ['SERIE', 'LIPPE', 'GT-FLÜGEL', 'DRAG-FLÜGEL'];
export const KIT_PARTS = [['splitter', 'FRONTSPLITTER'], ['skirts', 'SEITENSCHWELLER'], ['diffuser', 'HECKDIFFUSOR'], ['scoop', 'LUFTHUTZE']];
// Fahrwerk (Schieberegler): [Schlüssel, Name, Einheit, max]
export const SUSPENSION = [['ride', 'TIEFERLEGUNG', 'cm', 7], ['track', 'SPURBREITE', 'cm', 5], ['camber', 'STURZ', '°', 6], ['wheel', 'FELGENGRÖSSE', '%', 6]];

export function defaultStyle() {
  return { paint: { c: null, f: 'stock' }, rim: { c: null, f: 'stock' }, rimDesign: 0, caliper: null, neon: null,
    stripe: { t: 0, c: '#f4f4f0' }, tint: 0, spoiler: 0, splitter: 0, skirts: 0, diffuser: 0, scoop: 0, ride: 0, track: 0, camber: 0, wheel: 0 };
}

// ---------- Umrechnung des alten Formats (Index je Kategorie) ----------
const OLD_PAINTS = [null, ['#c4121d', 'metallic'], ['#0d1d4a', 'metallic'], ['#8be000', 'gloss'], ['#ff6a00', 'gloss'], ['#111214', 'matte'], ['#f2f0ea', 'pearl'],
  ['#5a1a9e', 'metallic'], ['#0b6e74', 'metallic'], ['#ff2d8a', 'gloss'], ['#c99a2e', 'metallic'], ['#dfe5ec', 'chrome']];
const OLD_RIMS = [null, ['#16171a', 'matte'], ['#3a3f46', 'metallic'], ['#8a5a2b', 'metallic'], ['#d4a537', 'metallic'], ['#f0f3f7', 'chrome'], ['#39ff88', 'gloss']];
const OLD_NEON = [null, '#19e6ff', '#ff2bd6', '#8bff1a', '#ff2020', '#ffffff'];
const OLD_STRIPE = [null, '#f4f4f0', '#0c0c0e', '#c4121d', '#d4a537'];
const OLD_CALIPER = [null, '#d01616', '#ffcc00', '#1d5bff', '#2fd14a'];
const isHex = c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c);
const clampInt = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+v || 0)));

export function normalizeStyle(s) {
  const d = defaultStyle();
  if (!s || typeof s !== 'object') return d;
  if (typeof s.paint === 'number') { const p = OLD_PAINTS[s.paint]; if (p) d.paint = { c: p[0], f: p[1] }; }
  else if (s.paint) d.paint = { c: isHex(s.paint.c) ? s.paint.c.toLowerCase() : null, f: FINISHES[s.paint.f] ? s.paint.f : 'stock' };
  if (typeof s.rim === 'number') { const r = OLD_RIMS[s.rim]; if (r) d.rim = { c: r[0], f: r[1] }; }
  else if (s.rim) d.rim = { c: isHex(s.rim.c) ? s.rim.c.toLowerCase() : null, f: FINISHES[s.rim.f] ? s.rim.f : 'stock' };
  if (typeof s.neon === 'number') d.neon = OLD_NEON[s.neon] || null; else d.neon = isHex(s.neon) ? s.neon.toLowerCase() : null;
  if (typeof s.caliper === 'number') d.caliper = OLD_CALIPER[s.caliper] || null; else d.caliper = isHex(s.caliper) ? s.caliper.toLowerCase() : null;
  if (typeof s.stripe === 'number') { if (OLD_STRIPE[s.stripe]) d.stripe = { t: 1, c: OLD_STRIPE[s.stripe] }; }
  else if (s.stripe) d.stripe = { t: clampInt(s.stripe.t, 0, STRIPE_TYPES.length - 1), c: isHex(s.stripe.c) ? s.stripe.c.toLowerCase() : '#f4f4f0' };
  if (typeof s.lower === 'number' && s.ride === undefined) d.ride = [0, 4, 7][s.lower] || 0;
  d.tint = clampInt(s.tint, 0, TINTS.length - 1);
  d.spoiler = clampInt(s.spoiler, 0, SPOILERS.length - 1);
  d.rimDesign = clampInt(s.rimDesign, 0, RIM_DESIGNS.length - 1);
  for (const [k] of KIT_PARTS) d[k] = s[k] ? 1 : 0;
  for (const [k, , , max] of SUSPENSION) if (s[k] !== undefined) d[k] = clampInt(s[k], 0, max);
  return d;
}

// ---------- Preise: bezahlt wird beim SPEICHERN jede geänderte Kategorie (zurück auf Serie ist kostenlos) ----------
const PRICE = {
  paint: s => !s.paint.c && s.paint.f === 'stock' ? 0 : s.paint.f === 'chrome' ? 5000 : s.paint.f === 'pearl' ? 2200 : 1200,
  rim: s => !s.rim.c && s.rim.f === 'stock' ? 0 : s.rim.f === 'chrome' ? 3000 : 900,
  rimDesign: s => [0, 1500, 1800, 2200][s.rimDesign],
  caliper: s => s.caliper ? 500 : 0,
  neon: s => s.neon ? 1500 : 0,
  stripe: s => s.stripe.t ? 1000 : 0,
  tint: s => [0, 500, 900, 1200][s.tint],
  spoiler: s => [0, 800, 2500, 3500][s.spoiler],
  splitter: s => s.splitter ? 1200 : 0, skirts: s => s.skirts ? 1400 : 0, diffuser: s => s.diffuser ? 1300 : 0, scoop: s => s.scoop ? 1100 : 0,
  ride: s => s.ride ? 600 : 0, track: s => s.track ? 700 : 0, camber: s => s.camber ? 500 : 0, wheel: s => s.wheel ? 900 : 0
};
const LABEL = { paint: 'LACK', rim: 'FELGENFARBE', rimDesign: 'FELGEN-DESIGN', caliper: 'BREMSSÄTTEL', neon: 'NEON', stripe: 'STREIFEN', tint: 'TÖNUNG',
  spoiler: 'SPOILER', splitter: 'FRONTSPLITTER', skirts: 'SCHWELLER', diffuser: 'DIFFUSOR', scoop: 'LUFTHUTZE', ride: 'TIEFERLEGUNG', track: 'SPURBREITE', camber: 'STURZ', wheel: 'FELGENGRÖSSE' };

export function styleChanges(saved, draft) {
  const a = normalizeStyle(saved), b = normalizeStyle(draft), out = [];
  for (const k of Object.keys(PRICE)) if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) out.push({ key: k, label: LABEL[k], price: PRICE[k](b) });
  return out;
}

// ---------- Leistung ----------
export const PERF_MAX = 10;
export const PERF_PARTS = [
  ['engine', 'MOTOR', 'Höchstgeschwindigkeit', 350],
  ['turbo', 'TURBO', 'Tempo mit Nitro', 320],
  ['gearbox', 'GETRIEBE', 'Beschleunigung', 300],
  ['nitro', 'NITRO-TANK', 'Hält länger, lädt schneller', 300],
  ['weight', 'LEICHTBAU', 'Beschleunigung + Lenkung', 280],
  ['handling', 'LENKUNG', 'Schnellere Spurwechsel', 275],
  ['brakes', 'BREMSEN', 'Stärkere Bremse', 250]
];
export const partCost = (key, level) => (PERF_PARTS.find(p => p[0] === key)?.[3] || 300) * (level + 1);
export function perfChanges(saved = {}, draft = {}) {
  const out = [];
  for (const [k, label] of PERF_PARTS) for (let l = saved[k] || 0; l < (draft[k] || 0); l++) out.push({ key: k, label: `${label} ${l + 1}`, price: partCost(k, l) });
  return out;
}

// Fahrwerte aus Grundleistung k (cars[i][3]) und Teile-Stufen. Bis Stufe 5 identisch mit den bisherigen Formeln.
export function physics(k, lv = {}) {
  const L = key => Math.max(0, Math.min(PERF_MAX, lv[key] || 0));
  const e = L('engine'), t = L('turbo'), g = L('gearbox'), n = L('nitro'), w = L('weight'), h = L('handling'), b = L('brakes');
  return {
    cruise: k * (190 + e * 3),
    boost: k * (280 + e * 5 + t * 6),
    brake: k * (105 + b * 13),
    accel: 1.3 * (1 + g * .05 + w * .025),
    steer: 9 + h * .45 + w * .12,
    nitroDrain: 27 - Math.min(n, 5) * 2 - Math.max(0, n - 5),
    nitroCharge: n * .8
  };
}
// Balken 0..1 für die Anzeige
export function statBars(k, lv) {
  const p = physics(k, lv);
  return [
    ['TEMPO', `${Math.round(p.cruise)} KM/H`, p.cruise / 360],
    ['NITRO', `${Math.round(p.boost)} KM/H`, p.boost / 560],
    ['BESCHLEUNIGUNG', `${Math.round(p.accel / 1.3 * 100)} %`, (p.accel - 1) / 1.2],
    ['LENKUNG', `${Math.round(p.steer / 9 * 100)} %`, p.steer / 15],
    ['BREMSEN', `${Math.round(p.brake)}`, p.brake / 400]
  ];
}

// ---------- Setups (3 Plätze je Auto) ----------
export function getSetups(all, i, current) {
  const s = all?.[i];
  if (s && Array.isArray(s.slots) && s.slots.length === 3) return { active: clampInt(s.active, 0, 2), slots: s.slots.map(normalizeStyle) };
  return { active: 0, slots: [normalizeStyle(current), defaultStyle(), defaultStyle()] };
}

// Preis einer Kategorie für den angegebenen Stil (für Preisschilder in der Garage)
export const categoryPrice = (key, style) => PRICE[key] ? PRICE[key](normalizeStyle(style)) : 0;
