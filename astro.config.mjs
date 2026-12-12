// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://codetreecompany.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [react()],
  // /servicios is written as servicios.html, so URLs stay exactly as they were
  // (no redirect to a trailing slash). nginx.conf maps one to the other.
  build: { format: 'file' },
  // Load the next page while the visitor hovers or touches its link
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  vite: {
    // /admin in development talks to the API container (`npm run services`)
    server: { proxy: { '/api': 'http://127.0.0.1:4010' } },
    build: {
      // Vite's default CSS minifier (lightningcss 1.33) deletes `translate` from any rule
      // that also has `transform`, which moves things out of place in production only.
      cssMinify: 'esbuild',
    },
  },
});
