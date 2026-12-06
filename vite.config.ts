import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createServer, defineConfig, type Plugin} from 'vite';

/**
 * Writes the page's content into the built index.html, so search engines, AI crawlers and
 * link previews that don't run JavaScript can read it. The browser replaces it on load.
 */
const prerender = (): Plugin => ({
  name: 'prerender',
  apply: 'build',
  async transformIndexHtml(html) {
    const server = await createServer({
      configFile: false,
      plugins: [react()],
      server: {middlewareMode: true, hmr: false, ws: false, watch: null},
      appType: 'custom',
      logLevel: 'error',
    });
    try {
      const {default: App} = await server.ssrLoadModule('/src/App.tsx');
      const root = '<div id="root"></div>';
      if (!html.includes(root)) throw new Error('prerender: #root not found in index.html');
      return html.replace(root, () => `<div id="root">${renderToStaticMarkup(createElement(App))}</div>`);
    } finally {
      await server.close();
    }
  },
});

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), prerender()],
    resolve: {
      alias: {
        '@': path.resolve(process.cwd(), '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
