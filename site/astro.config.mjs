// The Notebook. Notes live in the folders next to this one; outback does the rest.
import { defineConfig } from 'astro/config';
import outback from '#outback';
import { site } from './src/site.mjs';

export default defineConfig({
  site: 'https://notes.panos.wiki',
  integrations: [
    outback({
      content: '..',              // the note folders sit next to site/
      ignore: ['site', 'host'],   // top-level folders that are not notes
      math: site.math,           // TeX macros live in src/site.mjs
      smartypants: true,         // curly quotes and dashes in prose, like the blog
    }),
  ],
});
