import { bindings, defineConfig } from 'cf/config';

/**
 * The marketplace as a Cloudflare Worker: pages and `/api` from one script,
 * and everything the browser downloads from static assets, which the Vite
 * build of the browser makes. See `docs/cloudflare.md`.
 */
export default defineConfig({
  worker: {
    name: 'marketplace',
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: './src/worker.ts',
    // `/` is a page the Worker draws, not `index.html` as it is.
    assets: { htmlHandling: 'none' },
    env: {
      ASSETS: bindings.assets(),
      // Everything the marketplace keeps. Its table comes with the first request.
      DATA: bindings.d1({ name: 'marketplace' }),
      // Every host this Worker answers for. Angular draws pages for no other.
      NG_ALLOWED_HOSTS: bindings.text('localhost,*.workers.dev'),
      DEMO: bindings.text('true'),
    },
    observability: { enabled: true },
  },
});
