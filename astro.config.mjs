// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` is the production URL. Update it if the Vercel project name or domain changes.
export default defineConfig({
  site: 'https://abhishekpk.vercel.app',
  output: 'static',
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [sitemap()],
  // Inline CSS (about 4 KB gzipped) so first paint never waits on a stylesheet request.
  build: { inlineStylesheets: 'always' },
});
