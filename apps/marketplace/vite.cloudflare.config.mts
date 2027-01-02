import { cp } from 'node:fs/promises';
import { isAbsolute, join, resolve } from 'node:path';
import { cloudflare } from '@cloudflare/vite-plugin';
import { ngp } from '@push-based/vite-plugin-ngp';
import { type Plugin, type Rolldown, defineConfig } from 'vite';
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
    // Cloudflare refuses an upload of thousands of modules, and a Worker that
    // takes long to start. So there are three: the door, the server, which is
    // read with the first answer that has to be made, and what only draws
    // pages, which is read with the first page.
    ssr: {
      build: {
        minify: true,
        rolldownOptions: {
          output: {
            strictExecutionOrder: true,
            codeSplitting: {
              includeDependenciesRecursively: false,
              groups: [{ name: doorOrServerOrPages() }],
            },
          },
        },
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
    marketPictures('mexico-marino'),
  ],
});

/**
 * Names the file a module goes into: `door` has what the Worker imports when it
 * starts, `server` what it imports to make an answer, `pages` what is left.
 */
function doorOrServerOrPages() {
  const files = [
    ['door', 'src/worker.ts'],
    ['server', 'src/worker/marketplace.ts'],
  ].map(([name, entry]) => ({
    name,
    modules: new Set([join(app, entry)]),
    isKnown: false,
  }));
  return (id: string, chunking: Rolldown.ChunkingContext) => {
    for (const file of files) {
      if (!file.isKnown) {
        file.isKnown = true;
        // A set goes on to what is added while one walks it.
        for (const known of file.modules)
          for (const imported of chunking.getModuleInfo(known)?.importedIds ??
            [])
            file.modules.add(imported);
      }
      if (file.modules.has(id)) return file.name;
    }
    // The bundler's and Cloudflare's own modules have no path.
    return isAbsolute(id) ? 'pages' : 'door';
  };
}

/**
 * The pictures of a market from `markets/`, at the address its listings name.
 * Its texts are in the Worker: see `src/worker/market-files.ts`.
 */
function marketPictures(market: string): Plugin {
  const address = `/market-files/${market}`;
  const files = join(workspace, 'markets', market, 'files');
  return {
    name: 'marketplace:market-pictures',
    configureServer: ({ middlewares }) => {
      middlewares.use((request, _, next) => {
        if (request.url?.startsWith(`${address}/`)) {
          request.url = `/@fs${files}${request.url.slice(address.length)}`;
        }
        next();
      });
    },
    applyToEnvironment: ({ name }) => name === 'client',
    writeBundle: async ({ dir }) => {
      if (dir) await cp(files, join(dir, address), { recursive: true });
    },
  };
}
