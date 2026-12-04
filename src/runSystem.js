// RENN-SYSTEM: Spielmodi, Run-Challenges (3 pro Rennen), Statistik, Ergebnis-Bildschirm, Erfolge, lokale Rangliste.
// Alles ereignisgesteuert über die Labels von awardCredits() in main.js – keine Änderung an Physik oder Steuerung.
// Gespeichert (localStorage über db): trv_mode, trv_lifetime, trv_achievements, trv_leaderboard.
import { reportScore, reportAchievement } from './playGames.js';

// btn = Text im Menü-Knopf; distScore = Punkte für gefahrene Strecke (0 = nur Aktionen zählen)
export const MODES = {
  classic:  { name: 'KLASSIK',        btn: 'KLASSIK',     short: 'Endlos fahren, Rekord jagen',                                  scoreMult: 1 },
  time:     { name: 'ZEITRENNEN',     btn: 'ZEIT',        short: 'Checkpoints alle 1,5 km bringen Zeit',                         scoreMult: 1.2 },
  pursuit:  { name: 'POLIZEI-FLUCHT', btn: 'POLIZEI',     short: 'Start mit ★★★ – überlebe so lange du kannst',                  scoreMult: 1.5 },
  oncoming: { name: 'GEGENVERKEHR',   btn: 'GEGEN&shy;VERKEHR', short: 'Viel Gegenverkehr, doppelte Punkte',                    scoreMult: 2, hidden: true },   // alter Modus: ersetzt durch die Verkehrsrichtung (nur noch für alte Bestenlisten)
  nearmiss: { name: 'NEAR-MISS-JAGD', btn: 'NEAR MISS',   short: 'Nur knappe Vorbeifahrten zählen – jede bringt Zeit, die Kette multipliziert', scoreMult: 1, distScore: 0 },
  sprint:   { name: '5-KM-SPRINT',    btn: 'SPRINT',      short: '5 km so schnell wie möglich · Gold unter 1:20, Silber 1:35, Bronze 1:55', scoreMult: 1, distScore: 0 },
  rush:     { name: 'RUSH',           btn: 'RUSH',        short: 'Tempo und Verkehr steigen immer weiter – keine Bremse, ein Leben', scoreMult: 1.5 },
  daily:    { name: 'TAGES-CHALLENGE', btn: 'TÄGLICH',    short: '', scoreMult: 1 }
};
const TIME_START = 45, CHECKPOINT_M = 1500, CHECKPOINT_BONUS = 18;
const NM_START = 30, NM_CHAIN_WINDOW = 4, SPRINT_M = 5000, SPRINT_MEDALS = [['GOLD', 80], ['SILBER', 95], ['BRONZE', 115]], DAILY_REWARD = 3000;
const WEATHER_NAMES = { day: '☀ TAG', night: '🌙 NACHT', rain: '🌧 REGEN', storm: '⛈ STURM' };
export const fmtTime = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
// Tages-Challenge: aus dem Datum berechnet -> für alle Spieler am selben Tag gleich
export function dailyFor(key = todayKey(), carCount = 12) {
  let h = 2166136261; for (const ch of key) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
  const car = Math.floor(rnd() * carCount), weather = ['day', 'night', 'rain', 'storm'][Math.floor(rnd() * 4)];
  const kind = ['score', 'nearmiss', 'distance'][Math.floor(rnd() * 3)];
  const n = kind === 'score' ? 12000 + Math.floor(rnd() * 7) * 2000 : kind === 'nearmiss' ? 12 + Math.floor(rnd() * 7) * 2 : 3 + Math.floor(rnd() * 4);
  const text = kind === 'score' ? `${n.toLocaleString('de-DE')} Punkte` : kind === 'nearmiss' ? `${n} Near Misses` : `${n} km ohne Unfall`;
  return { key, car, weather, kind, n, text };
}

// Challenge-Vorlagen: [id, Text(n), Zielwerte, Belohnung je Ziel]
const CHALLENGES = [
  ['burst',    n => `${n} Near Misses in 10 s`,         [3, 4, 5],          [350, 500, 700]],
  ['overtake', n => `Überhole ${n} Autos`,              [15, 25, 35],       [250, 400, 550]],
  ['coins',    n => `Sammle ${n} Coins`,                [3, 5, 7],          [250, 400, 600]],
  ['air',      n => `${n}× über ein Auto springen`,      [1, 2, 3],          [300, 500, 750]],
  ['speed',    n => `${n} s mit Nitro-Tempo fahren`,    [5, 10, 15],        [300, 450, 650]],
  ['nobrake',  n => `${n} km ohne Bremsen`,             [1, 2, 3],          [300, 500, 700]],
  ['escape',   n => `Entkomme der Polizei mit ${'★'.repeat(n)}`, [1, 2, 3], [400, 650, 900]],
  ['roadblock',n => `Weiche ${n} Straßensperre${n > 1 ? 'n' : ''} aus`, [1, 2], [500, 800]],
  ['survive',  n => `Überlebe ${n} s`,                  [60, 90, 120],      [300, 450, 650]]
];

const ACHIEVEMENTS = [
  ['first_run',   'Erste Fahrt',        'Beende dein erstes Rennen'],
  ['escape1',     'Abgehängt',          'Entkomme zum ersten Mal der Polizei'],
  ['stars5',      'Meistgesucht',       'Erreiche Fahndungsstufe ★★★★★'],
  ['interceptor', 'Torero',             'Weiche einem Interceptor-Rammangriff aus'],
  ['nm100',       'Near-Miss-König',    '100 Near Misses insgesamt'],
  ['coins100',    'Sammler',            '100 Coins insgesamt'],
  ['km50',        'Langstrecke',        '50 km insgesamt'],
  ['v400',        'Schallmauer',        'Fahre 400 km/h'],
  ['air5',        'Flieger',            '5 Air Passes in einem Rennen'],
  ['cp10',        'Zeitjäger',          '10 Checkpoints in einem Zeitrennen'],
  ['pursuit90',   'Unaufhaltsam',       'Überlebe 90 s in Polizei-Flucht'],
  ['ghost',       'Geisterfahrer',      '20.000 Punkte mit Gegenverkehr'],
  ['challenge3',  'Challenge-Profi',    'Alle 3 Challenges in einem Rennen'],
  ['score50k',    'Rekordjäger',        '50.000 Punkte in einem Rennen'],
  ['chain10',     'Kettenreaktion',     'Near-Miss-Kette ×10 in der Near-Miss-Jagd'],
  ['sprint_gold', 'Sprint-Gold',        'Gold im 5-km-Sprint'],
  ['rush120',     'Adrenalin',          'Überlebe 120 s im Rush'],
  ['daily1',      'Tagessieger',        'Schaffe eine Tages-Challenge']
];
export { ACHIEVEMENTS };

const pick = a => a[Math.floor(Math.random() * a.length)];

export function createRunSystem({ db, award, message, sfx, addScore, carNames = [] }) {
  let mode = MODES[db.get('mode', 'classic')] ? db.get('mode', 'classic') : 'classic';
  // Verkehrsrichtung (gilt für alle Modi): 'same' = fährt mit dir, 'oncoming' = kommt dir entgegen (Punkte ×1,5)
  let trafficDir = db.get('trafficDir', 'same') === 'oncoming' ? 'oncoming' : 'same';
  if (mode === 'oncoming') { mode = 'classic'; trafficDir = 'oncoming'; db.set('mode', mode); db.set('trafficDir', trafficDir); }   // alter Modus -> neue Einstellung
  const dirFor = m => m === 'daily' ? 'same' : trafficDir;           // Tages-Challenge ist für alle gleich
  let lifetime = Object.assign({ runs: 0, nearMisses: 0, coins: 0, distance: 0 }, db.get('lifetime', {}));
  let unlocked = db.get('achievements', {});
  let run = null;

  function newChallenges() {
    const pool = CHALLENGES.filter(c => !(mode === 'pursuit' && c[0] === 'escape' && false));
    const chosen = [];
    while (chosen.length < 3) { const c = pick(pool); if (!chosen.some(x => x.id === c[0])) { const i = Math.floor(Math.random() * c[2].length); chosen.push({ id: c[0], text: c[1](c[2][i]), target: c[2][i], reward: c[3][i], value: 0, done: false }); } }
    return chosen;
  }

  function start() {
    run = {
      mode, traffic: dirFor(mode), time: 0, distance: 0, topSpeed: 0, nearMisses: 0, overtakes: 0, coins: 0, air: 0, maxStars: 0, escapes: 0, roadblocks: 0,
      interceptorDodges: 0, credits: 0, checkpoints: 0, timeLeft: mode === 'time' ? TIME_START : null, nextCheckpoint: CHECKPOINT_M,
      challenges: newChallenges(), burst: [], speedRun: 0, noBrake: 0, newAchievements: [], over: false,
      chain: 0, chainT: 99, bestChain: 0, sprintTime: null, daily: mode === 'daily' ? dailyFor(todayKey(), carNames.length || 12) : null, dailyDone: false
    };
    if (mode === 'nearmiss') run.timeLeft = NM_START;
    renderHud();
  }

  function unlock(id) {
    if (unlocked[id]) return;
    unlocked[id] = Date.now(); db.set('achievements', unlocked);
    const a = ACHIEVEMENTS.find(x => x[0] === id);
    if (run) run.newAchievements.push(a);
    message?.(`🏆 ERFOLG: ${a[1]}`);
    sfx?.escaped();
    reportAchievement(id);
  }

  function progress(id, value, absolute = false) {
    if (!run) return;
    let changed = false;
    for (const c of run.challenges) {
      if (c.id !== id || c.done) continue;
      const nv = absolute ? Math.max(c.value, value) : c.value + value;
      if (nv === c.value) continue;
      c.value = nv; changed = true;
      if (c.value >= c.target) {
        c.done = true; c.value = c.target;
        award(c.reward, `CHALLENGE ✓ ${c.text} +${c.reward}`);
        if (run.challenges.every(x => x.done)) unlock('challenge3');
      }
    }
    if (changed) renderHud();     // nur neu zeichnen, wenn sich etwas geändert hat (spart auf Handys viel Zeit)
  }

  // Label-Ereignisse aus awardCredits
  function event(label, paid = 0) {
    if (!run || run.over) return;
    if (!label.startsWith('CHALLENGE')) run.credits += paid;
    if (label.startsWith('NEAR MISS')) {
      run.nearMisses++; lifetime.nearMisses++;
      run.burst.push(run.time); run.burst = run.burst.filter(t => run.time - t <= 10);
      progress('burst', run.burst.length, true);
      if (run.mode === 'nearmiss') {
        run.chain = run.chainT <= NM_CHAIN_WINDOW ? Math.min(10, run.chain + 1) : 1; run.chainT = 0;
        run.bestChain = Math.max(run.bestChain, run.chain);
        const plus = Math.max(1.2, 2.5 - run.nearMisses * .03);
        run.timeLeft += plus; addScore?.(250 * run.chain);
        if (run.chain >= 10) unlock('chain10');
      }
      if (run.daily?.kind === 'nearmiss') dailyCheck(run.nearMisses);
    } else if (label.startsWith('OVERTAKE')) { run.overtakes++; progress('overtake', 1); }
    else if (label.startsWith('COIN')) { run.coins++; lifetime.coins++; progress('coins', 1); }
    else if (label.includes('AIR PASS')) { run.air++; progress('air', 1); if (run.air >= 5) unlock('air5'); }
    else if (label.startsWith('ESCAPED')) {
      const st = (label.match(/★/g) || []).length;
      run.escapes++; unlock('escape1'); progress('escape', st, true);
    } else if (label.startsWith('ROADBLOCK EVADED')) { run.roadblocks++; progress('roadblock', 1); }
    else if (label.startsWith('INTERCEPTOR')) { run.interceptorDodges++; unlock('interceptor'); }
    if (lifetime.nearMisses >= 100) unlock('nm100');
    if (lifetime.coins >= 100) unlock('coins100');
  }

  // jeden Frame während der Fahrt; gibt {end:{title,text}} zurück wenn das Rennen endet (Zeit abgelaufen)
  function dailyCheck(value) {
    const d = run.daily; if (!d || run.dailyDone || value < d.n) return;
    run.dailyDone = true; unlock('daily1');
    if (db.get('dailyDone', '') !== d.key) { db.set('dailyDone', d.key); award(DAILY_REWARD, `CHALLENGE ✓ TAGESZIEL: ${d.text} +${DAILY_REWARD}`); }
    else message?.('✓ TAGESZIEL ERREICHT (Belohnung heute schon abgeholt)');
    renderHud();
  }

  let timeScale = 1;   // ruhiger Modus: Uhr läuft langsamer (0.75)
  function tick(dt, { velocity, topSpeed, braking, stars, score = 0 }) {
    if (!run || run.over) return null;
    run.time += dt;
    run.chainT += dt;
    if (run.mode === 'nearmiss' && run.chain && run.chainT > NM_CHAIN_WINDOW) { run.chain = 0; }
    const m = velocity / 3.6 * dt;
    run.distance += m; lifetime.distance += m;
    run.topSpeed = Math.max(run.topSpeed, velocity);
    run.maxStars = Math.max(run.maxStars, stars || 0);
    if (velocity >= 400) unlock('v400');
    if (stars >= 5) unlock('stars5');
    if (lifetime.distance >= 50000) unlock('km50');
    // Nitro-Tempo: mehr als 15 % über dem normalen Reisetempo (topSpeed = Reisetempo des Autos), Sekunden zusammengezählt
    if (velocity >= topSpeed * 1.15) run.speedRun += dt;
    progress('speed', Math.floor(run.speedRun), true);
    run.noBrake = braking ? 0 : run.noBrake + m;
    progress('nobrake', Math.floor(run.noBrake / 1000), true);
    progress('survive', Math.floor(run.time), true);
    if (run.mode === 'pursuit' && run.time >= 90) unlock('pursuit90');
    if (run.mode === 'time') {
      run.timeLeft -= dt * timeScale;
      if (run.distance >= run.nextCheckpoint) {
        run.checkpoints++;
        const bonus = Math.max(8, CHECKPOINT_BONUS - run.checkpoints);           // Checkpoints werden knapper ...
        run.nextCheckpoint += CHECKPOINT_M + run.checkpoints * 250;                // ... und rücken weiter auseinander
        run.timeLeft += bonus;
        message?.(`⏱ CHECKPOINT ${run.checkpoints}  +${bonus} s`); sfx?.reward(3);
        if (run.checkpoints >= 10) unlock('cp10');
      }
      if (run.timeLeft <= 0) { run.timeLeft = 0; renderHud(); return { end: { title: 'TIME<br><em>UP.</em>', text: `Zeit abgelaufen · ${run.checkpoints} Checkpoints` } }; }
    }
    if (run.mode === 'nearmiss') {
      run.timeLeft -= dt * timeScale;
      if (run.timeLeft <= 0) { run.timeLeft = 0; return { end: { title: 'TIME<br><em>UP.</em>', text: `${run.nearMisses} Near Misses · beste Kette ×${run.bestChain}` } }; }
    }
    if (run.mode === 'sprint' && run.distance >= SPRINT_M) {
      run.sprintTime = run.time;
      const medal = SPRINT_MEDALS.find(m => run.time <= m[1]);
      if (medal?.[0] === 'GOLD') unlock('sprint_gold');
      return { end: { title: 'ZIEL<br><em>ERREICHT.</em>', text: `5 km in ${fmtTime(run.time)}${medal ? ' · ' + medal[0] : ''}` } };
    }
    if (run.mode === 'rush' && run.time >= 120) unlock('rush120');
    run.lastScore = score;
    if (run.daily && !run.dailyDone && (run.hudT = (run.hudT || 0) + dt) > .25) { run.hudT = 0; renderHud(); }
    if (run.daily?.kind === 'score') dailyCheck(score);
    if (run.daily?.kind === 'distance') dailyCheck(Math.floor(run.distance / 1000));
    renderTimer();
    return null;
  }

  // Rennende: Bestenliste, Erfolge, Ergebnis-HTML
  function finish(score, reason) {
    if (!run || run.over) return '';
    run.over = true;
    lifetime.runs++; db.set('lifetime', lifetime);
    unlock('first_run');
    if (score >= 50000) unlock('score50k');
    if ((run.mode === 'oncoming' || run.traffic === 'oncoming') && score >= 20000) unlock('ghost');
    score = finalScore(score);
    const board = db.get('leaderboard', {});
    let list = board[run.mode] || [], rank = 0;
    if (run.mode !== 'sprint' || run.sprintTime) {                   // Sprint nur mit Zielankunft in die Bestenliste
      const entry = { score: Math.floor(score), date: todayKey(), km: +(run.distance / 1000).toFixed(1) };
      if (run.sprintTime) entry.time = +run.sprintTime.toFixed(1);
      list = list.concat(entry).sort((a, b) => b.score - a.score).slice(0, 10);
      board[run.mode] = list; db.set('leaderboard', board);
      rank = list.indexOf(entry) + 1;
      reportScore(run.mode, Math.floor(score));
    }
    hideHud();
    const f = n => Math.round(n).toLocaleString('de-DE');
    const stat = (k, v) => `<div><small>${k}</small><b>${v}</b></div>`;
    return `<div class="res-mode">${MODES[run.mode].name}${run.traffic === 'oncoming' ? ' · GEGENVERKEHR' : ''}${rank && rank <= 10 ? ` · PLATZ ${rank} DER BESTENLISTE` : ''}</div>
      <div class="res-grid">${stat('DISTANZ', (run.distance / 1000).toFixed(2) + ' km')}${stat('TOP SPEED', f(run.topSpeed) + ' km/h')}${stat('ZEIT', f(run.time) + ' s')}
      ${stat('NEAR MISSES', run.nearMisses)}${stat('ÜBERHOLT', run.overtakes)}${stat('AIR PASSES', run.air)}
      ${stat('COINS', run.coins)}${stat('FAHNDUNG', run.maxStars ? '★'.repeat(run.maxStars) : '–')}${stat('CREDITS', '+' + f(run.credits))}
      ${run.mode === 'time' ? stat('CHECKPOINTS', run.checkpoints) : ''}${run.escapes ? stat('ENTKOMMEN', run.escapes + '×') : ''}
      ${run.mode === 'nearmiss' ? stat('BESTE KETTE', '×' + run.bestChain) : ''}${run.mode === 'sprint' ? stat('SPRINT', run.sprintTime ? fmtTime(run.sprintTime) : 'NICHT IM ZIEL') : ''}
      ${run.daily ? stat('TAGESZIEL', run.dailyDone ? '✓ ' + run.daily.text : '✗ ' + run.daily.text) : ''}</div>
      <div class="res-ch">${run.challenges.map(c => `<span class="${c.done ? 'ok' : ''}">${c.done ? '✓' : '✗'} ${c.text}</span>`).join('')}</div>
      ${run.newAchievements.length ? `<div class="res-ach">${run.newAchievements.map(a => `<span>🏆 ${a[1]}</span>`).join('')}</div>` : ''}`;
  }

  // ---------- HUD ----------
  const q = id => (typeof document !== 'undefined' ? document.getElementById(id) : null);
  function renderHud() {
    const el = q('runChallenges'); if (!el || !run) return;
    el.classList.remove('hidden');
    const d = run.daily, dv = !d ? 0 : d.kind === 'nearmiss' ? run.nearMisses : d.kind === 'distance' ? run.distance / 1000 : (run.lastScore || 0);
    el.querySelector('.list').innerHTML = (d ? `<div class="daily ${run.dailyDone ? 'done' : ''}"><span>${run.dailyDone ? '✓ ' : '📅 '}TAGESZIEL: ${d.text}</span><i style="width:${Math.min(100, dv / d.n * 100)}%"></i></div>` : '') + run.challenges.map(c =>
      `<div class="${c.done ? 'done' : ''}"><span>${c.done ? '✓ ' : ''}${c.text}</span><i style="width:${Math.min(100, c.value / c.target * 100)}%"></i></div>`).join('');
  }
  function renderTimer() {
    const el = q('runTimer'); if (!el) return;
    if (!run || !['time', 'nearmiss', 'sprint'].includes(run.mode)) { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    if (run.mode === 'sprint') { el.innerHTML = `${fmtTime(run.time)}<small>${Math.max(0, (SPRINT_M - run.distance) / 1000).toFixed(2)} KM BIS ZIEL</small>`; el.classList.remove('low'); return; }
    el.innerHTML = run.timeLeft.toFixed(1) + (run.mode === 'nearmiss' ? `<small>${run.chain > 1 ? 'KETTE ×' + run.chain : 'NEAR MISS = +ZEIT'}</small>` : '');
    el.classList.toggle('low', run.timeLeft < 10);
  }
  function hideHud() { q('runChallenges')?.classList.add('hidden'); q('runTimer')?.classList.add('hidden'); }

  function renderModes() {
    if (typeof document === 'undefined') return;
    // Knöpfe für alle Modi erzeugen (die Menü-Vorlage hat nur die ersten vier)
    const box = document.querySelector('[data-mode]')?.parentElement, shown = Object.entries(MODES).filter(([, m]) => !m.hidden);
    if (box && box.children.length !== shown.length) {
      box.innerHTML = shown.map(([k, m]) => `<button data-mode="${k}">${m.btn}</button>`).join('');
      box.classList.add('modes-8');
    }
    document.querySelectorAll('[data-mode]').forEach(b => { b.onclick = () => setMode(b.dataset.mode); b.classList.toggle('active', b.dataset.mode === mode); });
    const hint = q('modeHint'); if (hint) hint.textContent = mode === 'daily' ? dailyText() : MODES[mode].short;
    renderTraffic();
  }
  function renderTraffic() {
    if (typeof document === 'undefined') return;
    const d = dirFor(mode);
    document.querySelectorAll('[data-traffic]').forEach(b => { b.onclick = () => setTraffic(b.dataset.traffic); b.classList.toggle('active', b.dataset.traffic === d); b.disabled = mode === 'daily'; });
    const h = q('trafficHint');
    if (h) h.textContent = mode === 'daily' ? 'Tages-Challenge: Verkehr fährt immer in deine Richtung' : d === 'oncoming' ? 'Alle Autos kommen dir in allen Spuren entgegen · Punkte ×1,5' : 'Der Verkehr fährt in deine Richtung – überholen!';
  }
  function setTraffic(d) { if (d !== 'same' && d !== 'oncoming') return; trafficDir = d; db.set('trafficDir', d); renderTraffic(); }
  function dailyText() {
    const d = dailyFor(todayKey(), carNames.length || 12), done = db.get('dailyDone', '') === d.key;
    return `Heute: ${carNames[d.car] || 'Auto ' + (d.car + 1)} (Serie) · ${WEATHER_NAMES[d.weather]} · Ziel: ${d.text} · ${done ? '✓ heute geschafft' : '+' + DAILY_REWARD.toLocaleString('de-DE') + ' CR'}`;
  }
  // Sprint: schnellere Zeit = mehr Punkte (für die Bestenliste); sonst unverändert
  function finalScore(score) { return run?.mode === 'sprint' ? (run.sprintTime ? Math.round(1e6 / run.sprintTime) : 0) : score; }
  function setMode(m) { if (!MODES[m]) return; mode = m; db.set('mode', m); renderModes(); }

  function renderTrophies() {
    const el = q('trophyList'); if (!el) return;
    const board = db.get('leaderboard', {});
    const rows = k => (board[k] || []).filter(e => k !== 'daily' || e.date === todayKey()).slice(0, 5);
    el.innerHTML = `<h3>BESTENLISTE</h3><div class="lb">${Object.entries(MODES).filter(([k, m]) => !m.hidden || rows(k).length).map(([k, m]) => `<div><b>${m.name}${k === 'daily' ? ' (HEUTE)' : ''}</b>${rows(k).map((e, i) => `<span>${i + 1}. ${e.time ? fmtTime(e.time) : e.score.toLocaleString('de-DE')} <small>${e.km} km · ${e.date}</small></span>`).join('') || '<span><small>noch keine Fahrt</small></span>'}</div>`).join('')}</div>
      <h3>ERFOLGE ${Object.keys(unlocked).length}/${ACHIEVEMENTS.length}</h3><div class="ach">${ACHIEVEMENTS.map(([id, n, d]) => `<div class="${unlocked[id] ? 'on' : ''}"><b>${unlocked[id] ? '🏆' : '🔒'} ${n}</b><small>${d}</small></div>`).join('')}</div>
      <p class="hint-small">Gesamt: ${(lifetime.distance / 1000).toFixed(1)} km · ${lifetime.runs} Rennen · ${lifetime.nearMisses} Near Misses · ${lifetime.coins} Coins</p>`;
  }

  return {
    start, event, tick, finish, setMode, setTraffic, setTimeScale: s => { timeScale = s; }, renderModes, renderTrophies, finalScore,
    get mode() { return mode; }, get trafficDir() { return run && !run.over ? run.traffic : dirFor(mode); },
    get scoreMult() { return MODES[mode].scoreMult * ((run && !run.over ? run.traffic : dirFor(mode)) === 'oncoming' ? 1.5 : 1); }, get active() { return !!run && !run.over; },
    // Strecken-Punkte (0 bei Near-Miss-Jagd und Sprint)
    get distScore() { return MODES[mode].distScore ?? 1; },
    // RUSH: Tempo-Faktor steigt ohne Ende (null = normaler sanfter Start), Verkehr wird dichter, keine Bremse
    get speedFactor() { return run && !run.over && run.mode === 'rush' ? .85 + run.time * .0055 : null; },
    get trafficFactor() { return run && !run.over && run.mode === 'rush' ? Math.max(.45, 1 - run.time * .005) : 1; },
    get allowBrake() { return mode !== 'rush'; },
    get daily() { return dailyFor(todayKey(), carNames.length || 12); },
    _debug: { get run() { return run; }, get unlocked() { return unlocked; } }
  };
}
