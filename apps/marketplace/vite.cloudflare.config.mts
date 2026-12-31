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
    // takes long to start. So there are two: the server, and what only draws
    // pages, which is read with the first page somebody asks for.
    ssr: {
      build: {
        minify: true,
        rolldownOptions: {
          output: {
            strictExecutionOrder: true,
            codeSplitting: {
              includeDependenciesRecursively: false,
              groups: [{ name: serverOrPages() }],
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
 * Names the file a module goes into: `server` has what the Worker imports when
 * it starts, `pages` what it imports for its first page.
 */
function serverOrPages() {
  let server: Set<string> | undefined;
  return (id: string, chunking: Rolldown.ChunkingContext) => {
    if (!server) {
      server = new Set([join(app, 'src/worker.ts')]);
      // A set goes on to what is added while one walks it.
      for (const known of server)
        for (const imported of chunking.getModuleInfo(known)?.importedIds ?? [])
          server.add(imported);
    }
    // The bundler's and Cloudflare's own modules have no path.
    return server.has(id) || !isAbsolute(id) ? 'server' : 'pages';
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
