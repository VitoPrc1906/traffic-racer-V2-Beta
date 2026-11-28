import { defineConfig } from 'vite';
export default defineConfig({
  base: '/traffic-racer-V2-Beta/',
  server: { host: '0.0.0.0' },
  build: { target: 'es2020' }
});