import { defineConfig } from 'astro/config';

// The live address. Link previews and the canonical link are built from it.
export default defineConfig({
  site: 'https://izzuddin-portfolio.web.app',
  // The Content-Security-Policy in firebase.json allows files from this site only,
  // so nothing may be written into the page or the stylesheet instead of a file.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
