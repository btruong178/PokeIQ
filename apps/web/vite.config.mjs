/**
 * @file Configures the web dev server, build, and test environment.
 */
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const sourceDirs = ['app', 'assets', 'features', 'shared', 'styles'];

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: Object.fromEntries(
      sourceDirs.map((name) => [name, fileURLToPath(new URL(`./src/${name}`, import.meta.url))]),
    ),
  },
  server: {
    host: process.env.HOST || 'localhost',
    port: 3000,
    strictPort: true,
  },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.js'],
  },
});
