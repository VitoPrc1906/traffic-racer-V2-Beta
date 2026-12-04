# Neon Coast Racer – Apple App Store (App Store Connect)

Alles zum Hineinkopieren. Zeichengrenzen von Apple stehen jeweils dabei.

## App anlegen („Neue App“)
- Plattform: **iOS**
- Name: **Neon Coast Racer**
- Primäre Sprache: **Deutsch**
- Bundle-ID: **io.github.vitoprc1906.neoncoastracer**
  (vorher unter developer.apple.com → Certificates, IDs & Profiles → Identifiers → „+“ → App IDs → App anlegen, Beschreibung „Neon Coast Racer“, keine Capabilities nötig)
- SKU: **neoncoastracer**
- Benutzerzugriff: **Vollständiger Zugriff**

## App-Informationen
- Untertitel (max. 30):
  - DE: `Küsten-Racer mit ruhigem Modus`
  - EN: `Coastal racer with calm mode`
  - IT: `Corse in costa, modalità calma`
- Kategorie: **Spiele** → Unterkategorien **Rennspiele** und **Action**
- Inhaltsrechte: „Enthält keine Inhalte Dritter“ → **Nein** (alle Inhalte sind eigene oder frei lizenziert)
- Altersfreigabe (Fragebogen): überall **Keine** – außer „Cartoon- oder Fantasiegewalt“: **Selten/mild** (Autounfälle ohne Verletzte). Kein Glücksspiel, keine Wettbewerbe, kein uneingeschränkter Internetzugang, keine Lootboxen. Ergebnis erwartet: **4+**
- Datenschutz-URL: `https://vitoprc1906.github.io/traffic-racer-V3-Beta-2/privacy.html`
- Support-URL: `https://vitoprc1906.github.io/traffic-racer-V3-Beta-2/support.html`
- Marketing-URL (optional): `https://vitoprc1906.github.io/traffic-racer-V3-Beta-2/`

## App-Datenschutz („Datenschutz der App“)
- „Erfassen Sie oder Ihre Drittanbieter Daten von dieser App?“ → **Nein, wir erfassen keine Daten**

## Preis und Verfügbarkeit
- Preis: **Kostenlos (0,00)**
- Verfügbarkeit: alle Länder

## Werbetext (max. 170, kann jederzeit ohne Prüfung geändert werden)
- DE: `Fünf Welten, zwölf Autos, kein Stress: Im ruhigen Modus fährst du ohne Blitze, ohne Blaulicht und mit unendlich Credits.`
- EN: `Five worlds, twelve cars, zero stress: in calm mode you drive without lightning, without flashing lights and with unlimited credits.`
- IT: `Cinque mondi, dodici auto, zero stress: in modalità calma guidi senza fulmini, senza lampeggianti e con crediti infiniti.`

## Schlüsselwörter (max. 100 Zeichen, mit Komma, ohne Leerzeichen)
- DE: `rennspiel,auto,verkehr,autismus,ruhig,offline,polizei,küste,neon,sportwagen,tuning,endlos,racing`
- EN: `racing,car,traffic,autism,calm,offline,police,coast,neon,sports car,tuning,endless,highway`
- IT: `corse,auto,traffico,autismo,calma,offline,polizia,costa,neon,tuning,infinito,autostrada`

## Beschreibung (max. 4000)
Die drei Beschreibungen aus `store/google-play.md` („Vollständige Beschreibung“ Deutsch / English / Italiano) passen 1:1.

## Screenshots
- iPhone 6,9″ (Pflicht, 1320 × 2868): Ordner `store/screenshots/iphone-6.9/` – 3 bis 10 Bilder hochladen (Reihenfolge = Dateiname).
- Apple skaliert diese automatisch für kleinere iPhones.
- Die App ist **nur für iPhone** eingestellt → keine iPad-Bilder nötig.

## Version / Build
- Version: **1.0**
- Build: kommt automatisch aus GitHub Actions („iOS: bauen + zu TestFlight“), Build-Nummer = Lauf-Nummer.
- „Was ist neu“: bei der ersten Version nicht nötig.
- Copyright: `2026 <dein Name wie im Apple-Konto>`
- Hinweise für die Prüfung (App Review Information): kein Login nötig. Text z. B.:
  `No account needed. Tap "START RACE" to play. Steering: on-screen arrows or tilt (Settings → Controls). Calm mode (Settings) is an accessibility mode with reduced stimuli.`
- Kontaktdaten für die Prüfung: deine eigenen (sieht nur Apple).

## Exportbestimmungen
Bereits in der App hinterlegt (ITSAppUsesNonExemptEncryption = false) – Apple fragt nicht mehr nach.
