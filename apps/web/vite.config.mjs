/**
 * @file Configures the web dev server, build, and test environment.
 */
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const sourceDirs = ['app', 'assets', 'features', 'pages', 'shared', 'styles'];

/**
 * Serves the generated JSDoc homepages at the directory URLs linked from the README.
 * @returns {Object} Vite dev-server plugin.
 */
function jsdocIndex() {
  return {
    name: 'pokeiq-jsdoc-index',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const match = request.url?.match(/^\/jsdocs\/(frontend|backend)(\/)?(\?.*)?$/);
        if (!match) return next();

        const [, area, slash, query = ''] = match;
        if (!slash) {
          response.writeHead(308, { Location: `/jsdocs/${area}/${query}` });
          return response.end();
        }
        request.url = `/jsdocs/${area}/index.html${query}`;
        return next();
      });
    },
  };
}

export default defineConfig({
  plugins: [jsdocIndex(), react()],
  resolve: {
    alias: Object.fromEntries(
      sourceDirs.map((name) => [name, fileURLToPath(new URL(`./src/${name}`, import.meta.url))]),
    ),
  },
  server: {
    host: process.env.HOST || 'localhost',
    port: 3000,
    strictPort: true,
    watch: { usePolling: process.env.POKEIQ_USE_POLLING === 'true' },
    proxy: {
      '/dynamoDB-api': {
        target: process.env.POKEIQ_API_PROXY || 'http://127.0.0.1:8080',
        changeOrigin: true,
      },
    },
  },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.js'],
  },
});
