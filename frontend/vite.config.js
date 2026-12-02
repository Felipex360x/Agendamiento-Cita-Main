import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const proxy = {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true,
    xfwd: true, // envía la IP real del cliente (sirve para el límite de intentos)
  },
  // Solo se reenvía la ruta que revisa el estado de Spring.
  '/actuator/health': {
    target: 'http://localhost:8080',
    changeOrigin: true,
  },
  '/doc': {
    target: 'http://localhost:8080',
    changeOrigin: true,
  },
};

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
  server: {
    host: 'localhost',
    port: 5173,
    proxy,
  },
  preview: {
    host: 'localhost',
    port: 5173,
    proxy,
  },
  build: {
    outDir: 'dist',
  },
});
