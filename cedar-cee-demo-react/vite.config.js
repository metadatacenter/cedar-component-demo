import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // The port create-react-app served on, which the README and the repository's
    // launch configuration both name.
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
