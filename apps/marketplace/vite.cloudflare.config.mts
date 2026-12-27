import { join, resolve } from 'node:path';
import { cloudflare } from '@cloudflare/vite-plugin';
import { ngp } from '@push-based/vite-plugin-ngp';
import { defineConfig } from 'vite';
import { budgets, picturesBeforeScripts } from './vite.config.mts';

const app = import.meta.dirname;
const workspace = resolve(app, '../..');

/**
 * The same app for Cloudflare: `src/worker.ts` runs in their runtime, in the
 * dev server too, and the plugin of Cloudflare owns that environment. So
 * `ssr` of ngp, which means Node, stays off. What is built goes to
 * `.cloudflare/output`, where `alchemy.run.ts` looks for it.
 */
export default defineConfig({
  root: app,
  cacheDir: join(workspace, 'node_modules/.vite/marketplace-cloudflare'),
  resolve: { tsconfigPaths: true },
  server: { port: 4300, strictPort: true },
  environments: {
    // Cloudflare refuses an upload of thousands of modules.
    ssr: {
      build: {
        minify: true,
        rolldownOptions: { output: { codeSplitting: false } },
      },
    },
  },
  plugins: [
    ngp({
      tsconfig: 'tsconfig.app.json',
      inlineStyleLanguage: 'scss',
      entries: ['src/main.ts', 'src/worker.ts'],
      budgets,
    }),
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    picturesBeforeScripts(),
  ],
});
