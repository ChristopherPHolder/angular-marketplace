import { join, resolve } from 'node:path';
import { type Budget, ngp } from '@push-based/vite-plugin-ngp';
import { type Plugin, defineConfig } from 'vite';

const app = import.meta.dirname;
const workspace = resolve(app, '../..');
const out = join(workspace, 'dist/apps/marketplace');

/** How much the browser may have to download. */
export const budgets: Budget[] = [
  { type: 'initial', maximumWarning: '680kb', maximumError: '720kb' },
  { type: 'anyComponentStyle', maximumWarning: '4kb', maximumError: '8kb' },
];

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
      budgets,
    }),
    picturesBeforeScripts(),
  ],
}));

/**
 * The server sends a page that is ready to look at, so its first picture comes
 * before the scripts that make it work. Browsers would load all scripts first,
 * because they are further up in the page.
 */
export function picturesBeforeScripts(): Plugin {
  return {
    name: 'marketplace:pictures-before-scripts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        html.replace(
          /<(link rel="modulepreload"|script type="module") /g,
          '<$1 fetchpriority="low" ',
        ),
    },
  };
}
