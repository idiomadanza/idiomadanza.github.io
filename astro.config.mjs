import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://idiomadanza.de',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    })
  ],
  image: {
    formats: ['avif', 'webp'],
  },
  build: {
    // Das eine globale Stylesheet inline legen: sonst blockiert es den ersten
    // Render (Lighthouse mobil ~510 ms). Die CSP erlaubt das seit
    // netlify.toml style-src 'self' 'unsafe-inline'.
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Skripte nie inline ausliefern: nur so kann die CSP mit script-src 'self'
      // ohne Nonce/Hashes auskommen. Astro würde kleine Bundles sonst in den
      // HTML-Output einbetten (assetsInlineLimit).
      assetsInlineLimit: (filePath) => (filePath.endsWith('.js') ? false : undefined),
    },
  },
});
