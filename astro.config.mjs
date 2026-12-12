// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Dominio da confermare con Simone (prima scelta: sprintspirli.it).
  site: 'https://www.sprintspirli.it',
  integrations: [
    sitemap({
      // La pagina di ringraziamento non va indicizzata.
      filter: (page) => !page.includes('/grazie'),
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
