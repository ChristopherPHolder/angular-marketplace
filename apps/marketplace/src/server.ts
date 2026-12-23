import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import {
  DEMO_PASSWORD,
  DEMO_PEOPLE,
} from '@marketplace/sources/demo/authentication';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from './server/create-server';
import { markets } from '@marketplace/server/markets';
import { plannedSources } from './server/markets/planned-sources';

const angularApp = new AngularNodeAppEngine();

const app = createServer({
  markets,
  sourcesFor: plannedSources(),
  demoPeople: DEMO_PEOPLE.map((person) => ({
    ...person,
    password: DEMO_PASSWORD,
  })),
  logger: { level: process.env['LOG_LEVEL'] ?? 'warn' },
  pages: {
    files: resolve(dirname(fileURLToPath(import.meta.url)), '../browser'),
    draw: async (request, response) => {
      const page = await angularApp.handle(request);
      if (page) await writeResponseToNodeResponse(page, response);
      return Boolean(page);
    },
  },
});

/** Start the server if this module is the main entry point, or it is run by PM2. */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = Number(process.env['PORT'] || 4000);
  for (const signal of ['SIGTERM', 'SIGINT'] as const) {
    process.once(signal, () => {
      // Lets requests finish, then nothing keeps the process alive.
      void app.close().then(() => process.exit(0));
    });
  }
  // Reachable from outside a container too, unless told otherwise.
  await app.listen({ port, host: process.env['HOST'] ?? '0.0.0.0' });
  console.log(`Server listening on http://localhost:${port}`);
  await tellNx();
}

/** Set when Nx waits for this server to be ready. */
async function tellNx(): Promise<void> {
  if (!process.env['NX_READY_SIGNAL_SOCKET']) return;
  try {
    // Function keeps TypeScript and bundlers from rewriting or bundling the import
    const load = new Function('s', 'return import(s)') as (
      s: string,
    ) => Promise<{ emitReadySignal(server: unknown): boolean }>;
    (await load('@nx/js/ready-signal')).emitReadySignal(app.server);
  } catch {
    // @nx/js isn't installed
  }
}

/** For the Angular CLI: the dev server and the build ask the same app. */
export const reqHandler = createNodeRequestHandler(
  async (request, response) => {
    await app.ready();
    app.routing(request, response);
  },
);
