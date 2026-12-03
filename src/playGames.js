// GOOGLE PLAY GAMES – vorbereitete Anbindung.
// Solange kein Play-Games-Plugin in der Android-App installiert ist (oder im Browser), tun diese Funktionen nichts.
// Einrichtung (braucht dein Play-Console-Konto):
//   1. Play Console > Play Games Services > Spiel anlegen, Bestenlisten (je Modus) und Erfolge (IDs aus runSystem.js) erstellen.
//   2. Ein Capacitor-Plugin für Play Games installieren und `npx cap sync android` ausführen.
//   3. Die Play-Console-IDs unten in LEADERBOARD_IDS / ACHIEVEMENT_IDS eintragen.
const LEADERBOARD_IDS = { classic: '', time: '', pursuit: '', oncoming: '' };
const ACHIEVEMENT_IDS = {}; // z. B. { escape1: 'CgkI...' }

function plugin() {
  return (typeof window !== 'undefined' && window.Capacitor?.Plugins?.PlayGames) || null;
}

export function reportScore(mode, score) {
  const p = plugin(), id = LEADERBOARD_IDS[mode];
  if (!p || !id) return;
  try { p.submitScore?.({ leaderboardId: id, score }); } catch (e) { console.warn('Play Games Score', e); }
}

export function reportAchievement(key) {
  const p = plugin(), id = ACHIEVEMENT_IDS[key];
  if (!p || !id) return;
  try { p.unlockAchievement?.({ achievementId: id }); } catch (e) { console.warn('Play Games Erfolg', e); }
}
