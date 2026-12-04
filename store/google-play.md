# Neon Coast Racer – Google Play Eintrag

Alles hier zum Hineinkopieren in die Play Console.

## Technische Daten
- Paketname: `io.github.vitoprc1906.neoncoastracer` (kann nach dem ersten Hochladen nie mehr geändert werden)
- Version: 1.0 (versionCode 1). Für jedes Update in `android/app/build.gradle` `versionCode` um 1 erhöhen.
- Ziel-API: 36 (Android 16), Mindestversion: Android 7.0 (API 24)
- Datei zum Hochladen: `android/app/build/outputs/bundle/release/app-release.aab`
  - Bauen: `npm run android:aab` (siehe README-Abschnitt unten)
- Datenschutzerklärung (URL, nach dem nächsten Upload der Webseite erreichbar):
  `https://vitoprc1906.github.io/traffic-racer-V3-Beta-2/privacy.html`

## App-Name (max. 30 Zeichen)
Neon Coast Racer

## Kurzbeschreibung (max. 80 Zeichen)
- DE: Endlos-Rennspiel an der Küste – mit ruhigem Modus ohne Stress und Reizflut.
- EN: Endless coastal racer – with a calm mode free of stress and sensory overload.
- IT: Corsa infinita sulla costa – con modalità calma senza stress né troppi stimoli.

## Vollständige Beschreibung

### Deutsch
Rase durch fünf Welten – von der italienischen Küste über eine Neon-Stadt bis zu verschneiten Bergen.

🏁 SPIELMODI
• Klassik, Zeitrennen, Polizei-Flucht, Near-Miss-Jagd, 5-km-Sprint, Rush und tägliche Challenge
• Verkehr in deiner Richtung oder Gegenverkehr in allen Spuren
• Tag, Nacht, Regen und Sturm – mit Scheinwerfern, Bremslichtern und Blinkern

🚗 GARAGE
• 12 Autos zum Kaufen, Lackieren und Tunen
• Felgen, Spoiler, Tieferlegung, Leistungsteile und Setups

🌿 RUHIGER MODUS (autismusfreundlich)
• Keine Blitze, kein Blaulicht-Flackern, leiserer Ton
• Langsameres Tempo, sanftere Lenkung, weniger Verkehr, immer eine freie Spur
• Unfälle und Polizei beenden das Rennen nie
• Unendlich Credits in einem eigenen Spielstand – dein normaler Spielstand bleibt erhalten

📱 STEUERUNG
• Tippen oder Handy neigen (Hoch- und Querformat)
• Grafikstufen und automatische Anpassung für flüssiges Spielen

🌐 Deutsch, English, Italiano
🔒 Keine Werbung, kein Konto, keine Datensammlung – funktioniert komplett offline.

### English
Race through five worlds – from the Italian coast to a neon city and snowy mountains.

🏁 GAME MODES
• Classic, Time Trial, Police Chase, Near-Miss Hunt, 5 km Sprint, Rush and a daily challenge
• Traffic in your direction or oncoming traffic in every lane
• Day, night, rain and storm – with headlights, brake lights and turn signals

🚗 GARAGE
• 12 cars to buy, paint and tune
• Rims, spoilers, lowering, performance parts and setups

🌿 CALM MODE (autism-friendly)
• No lightning, no flashing police lights, quieter sound
• Slower speed, gentler steering, less traffic, always one free lane
• Crashes and police never end the race
• Unlimited credits in a separate save – your normal progress is kept

📱 CONTROLS
• Tap or tilt your phone (portrait and landscape)
• Graphics levels and automatic adjustment for smooth gameplay

🌐 Deutsch, English, Italiano
🔒 No ads, no account, no data collection – works completely offline.

### Italiano
Sfreccia attraverso cinque mondi – dalla costa italiana a una città al neon fino alle montagne innevate.

🏁 MODALITÀ
• Classica, A tempo, Fuga dalla polizia, Caccia ai near miss, Sprint 5 km, Rush e sfida del giorno
• Traffico nella tua direzione o contromano in ogni corsia
• Giorno, notte, pioggia e tempesta – con fari, luci di stop e frecce

🚗 GARAGE
• 12 auto da comprare, verniciare ed elaborare
• Cerchi, alettoni, assetto ribassato, componenti e setup

🌿 MODALITÀ CALMA (adatta all'autismo)
• Niente fulmini, niente lampeggianti, audio più basso
• Velocità ridotta, sterzo più dolce, meno traffico, sempre una corsia libera
• Incidenti e polizia non terminano mai la gara
• Crediti infiniti in un salvataggio separato – i tuoi progressi normali restano

📱 COMANDI
• Tocca o inclina il telefono (verticale e orizzontale)
• Livelli grafici e regolazione automatica per un gioco fluido

🌐 Deutsch, English, Italiano
🔒 Niente pubblicità, nessun account, nessuna raccolta dati – funziona completamente offline.

## Play Console: Fragebögen (Empfehlung)
- **App-Kategorie:** Spiel → Rennspiele
- **Werbung:** Nein, die App enthält keine Werbung
- **Datensicherheit:** Es werden keine Nutzerdaten erhoben oder weitergegeben. Daten werden nicht verschlüsselt übertragen, weil gar keine übertragen werden.
- **Zielgruppe:** 13+ empfohlen. Wer „unter 13“ angibt, muss zusätzlich die Familienrichtlinien erfüllen.
- **Inhaltseinstufung (IARC):** keine Gewalt gegen Personen, keine Sprache, kein Glücksspiel, keine Käufe mit echtem Geld. Autounfälle und Polizeiverfolgung ohne Verletzte. Erwartet: USK 0–6 / PEGI 3–7.
- **Behördliche Apps / Nachrichten / COVID:** Nein

## Grafiken, die die Play Console verlangt
- App-Symbol 512×512: `store/icon-512.png`
- Feature-Grafik 1024×500: `store/feature-1024x500.png`
- Handy-Screenshots (1080 × 1920): Ordner `store/screenshots/android-phone/` – 2 bis 8 hochladen

## Neue Version bauen (Ubuntu-Terminal)
```bash
cd /var/www/traffic-racer-professional
export JAVA_HOME=$(ls -d ~/tools/jdk-21*) ANDROID_HOME=~/tools/android-sdk
npm run android:aab
```
Danach liegt die neue Datei unter `android/app/build/outputs/bundle/release/app-release.aab`.

**Wichtig:** Der Signaturschlüssel liegt in `~/neon-coast-racer-keys/`. Diesen Ordner sicher aufbewahren (z. B. auf einem USB-Stick) und niemals teilen. Ohne ihn können keine Updates hochgeladen werden.
