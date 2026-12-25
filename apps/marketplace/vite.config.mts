import { join, resolve } from 'node:path';
import { ngp } from '@push-based/vite-plugin-ngp';
import { defineConfig } from 'vite';

const app = import.meta.dirname;
const workspace = resolve(app, '../..');
const out = join(workspace, 'dist/apps/marketplace');

export default defineConfig(({ command }) => ({
  root: app,
  cacheDir: join(workspace, 'node_modules/.vite/marketplace'),
  build: { outDir: out, emptyOutDir: true },
  // Where `server.ts` looks for it. The plugin says `client`.
  environments: {
    client: { build: { outDir: join(out, 'browser') } },
    // The image has no packages, so the built server brings its own.
    ...(command === 'build' && { ssr: { resolve: { noExternal: true } } }),
  },
  resolve: { tsconfigPaths: true },
  server: { port: 4200, strictPort: true },
  plugins: [
    ngp({
      tsconfig: 'tsconfig.app.json',
      inlineStyleLanguage: 'scss',
      ssr: { allowedHosts: ['localhost'] },
      budgets: [
        { type: 'initial', maximumWarning: '680kb', maximumError: '720kb' },
        {
          type: 'anyComponentStyle',
          maximumWarning: '4kb',
          maximumError: '8kb',
        },
      ],
    }),
  ],
}));
