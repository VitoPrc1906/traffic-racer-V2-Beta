# Traffic Racer — Professional Edition (Prototype)

## Starten
```bash
npm install
npm run dev
```
Vite zeigt eine lokale URL an (standardmäßig http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## Mobile / Capacitor Vorbereitung
Die Browser-Version ist zuerst zu testen. Für native Builds:
```bash
npm run sync
npx cap add android
npx cap open android
```
Für iOS ist ein Mac mit Xcode erforderlich:
```bash
npm run sync
npx cap add ios
npx cap open ios
```

## Enthalten
- Three.js 3D-Szene mit Verfolgungskamera
- Autobahn, Fahrbahnmarkierungen, Leitplanken und einfache Bäume
- Spielerfahrzeug und KI-Verkehr
- Ausweichen, Nitro, Kollisionen und Münzen
- Garage mit sechs Fahrzeugvarianten und lokalem Freischalten
- Lokale Speicherung von Münzen, Fahrzeugen und Bestwert
- Tastatur-, Touch- und Gyroskop-Steuerungsgrundlage
- Vite-Build und Capacitor-Konfiguration

## Noch nicht enthalten
Dies ist ein umfangreicher spielbarer Prototyp, kein fertiges kommerzielles Rennspiel. Es fehlen insbesondere lizenzierte/hochwertige 3D-Fahrzeug- und Umgebungsassets, echte Reifen-/Fahrphysik, LKW-/Bus-KI, Sound/Musik, Wettereffekte, Backend-Konten, serverseitige Ranglisten, Anti-Cheat, In-App-Käufe, Werbenetzwerk, Datenschutz-/Store-Rechtstexte und Store-Zertifizierung. Monetarisierung ist nicht aktiv.

Vor einer Veröffentlichung müssen Gameplay, mobile Berechtigungen, Leistung, Datenschutz und Käufe getestet werden.
