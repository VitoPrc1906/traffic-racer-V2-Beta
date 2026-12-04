import { defineConfig } from 'vite';
export default defineConfig({
  // Web (GitHub Pages) unter /traffic-racer-V3-Beta-2/, App (Capacitor) mit relativen Pfaden
  base: process.env.CAP_APP ? './' : '/traffic-racer-V3-Beta-2/',
  server: { host: '0.0.0.0' },
  build: { target: 'es2020' },
  // Versionsstempel (Datum/Uhrzeit des Builds) – im Menü sichtbar, damit klar ist, welche Version läuft
  define: { __BUILD__: JSON.stringify(new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })) }
});