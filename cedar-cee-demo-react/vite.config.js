import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Matches the dev-server URL documented in README.md.
    port: 3000
  },
  build: {
    outDir: 'build'
  },
  test: {
    reporters: ['default', './scripts/test-monitor-vitest.mjs'],
    maxWorkers: process.env.CEDAR_TEST_WORKERS ? Number(process.env.CEDAR_TEST_WORKERS) : undefined,
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setup-tests.js']
  }
});
