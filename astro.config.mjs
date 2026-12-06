// @ts-check
import { defineConfig } from 'astro/config';
import { writeFileSync } from 'node:fs';
import { allRedirects, patternRedirects } from './src/data/redirects.ts';

// Writes dist/_redirects (Cloudflare Pages / Netlify syntax) so the host answers old URLs with a real 301.
// Astro's own `redirects` below also leaves a small meta-refresh page at each old URL as a fallback.
const hostRedirects = {
  name: 'host-redirects',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const lines = [...Object.entries(allRedirects), ...patternRedirects].map(([from, to]) => `${from} ${to} 301`);
      writeFileSync(new URL('_redirects', dir), lines.join('\n') + '\n');
    },
  },
};

// Old WordPress URLs end in a slash (/kenya-tour-packages/); keep that shape so links and
// Google's index stay valid.
export default defineConfig({
  site: 'https://vishvyatraholidays.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { responsiveStyles: false },
  redirects: Object.fromEntries(Object.entries(allRedirects).map(([from, to]) => [from, { status: 301, destination: to }])),
  integrations: [hostRedirects],
});
