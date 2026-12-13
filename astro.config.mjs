// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Su GitHub Pages (anteprima) il workflow imposta SITE_URL e SITE_BASE.
// Con il dominio definitivo (da confermare: sprintspirli.it) la base è "/".
const site = process.env.SITE_URL ?? 'https://www.sprintspirli.it';
const base = process.env.SITE_BASE ?? '/';

export default defineConfig({
  site,
  base,
  integrations: [
    sitemap({
      // La pagina di ringraziamento non va indicizzata.
      filter: (page) => !page.includes('/grazie'),
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
