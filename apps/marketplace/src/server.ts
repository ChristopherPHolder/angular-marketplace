import type { IncomingMessage, ServerResponse } from 'node:http';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
} from '@angular/ssr/node';
import { NodeHttpServer, NodeRuntime } from '@effect/platform-node';
import {
  Cause,
  Console,
  Context,
  Effect,
  Exit,
  Layer,
  Logger,
  ManagedRuntime,
  References,
  Runtime,
} from 'effect';
import { FetchHttpClient, HttpRouter } from 'effect/http';
import { Otlp, OtlpSerialization } from 'effect/observability';
import { KeptData } from '@marketplace/server/storage';
import { keptInFile } from '@marketplace/server/storage-file';
import { routerConfig } from './server/create-server';
import { listen } from './server/listen';
import { Environment, environment } from './server/environment';
import { marketplaceFor } from './server/marketplace-for';
import type { PageContext } from './server/own-address';
import { renderingAsAsked } from './server/rendering';

const angularApp = new AngularNodeAppEngine();

/** With the files of the browser build next to it, and data that may be in a file. */
const app = ({ rendering: told, ...settings }: Environment) => {
  const pages = renderingAsAsked(angularApp, told);
  return marketplaceFor(settings, {
    files: resolve(dirname(fileURLToPath(import.meta.url)), '../browser'),
    rendering: told,
    draw: (request, market, rendering) =>
      pages.handle(request, {
        ownAddress: settings.ownAddress,
        market,
        rendering,
      } satisfies PageContext),
  }).pipe(
    Layer.provide(
      settings.dataFile ? keptInFile(settings.dataFile) : KeptData.layerMemory,
    ),
  );
};

/**
 * What the server says about its work: a line of JSON for whatever goes wrong,
 * and traces, metrics and logs for an OpenTelemetry collector if there is one.
 */
const telemetry = ({ logLevel }: Environment) =>
  Otlp.layerFromConfig({ resource: { serviceName: 'marketplace' } }).pipe(
    Layer.provide([OtlpSerialization.layerJson, FetchHttpClient.layer]),
    Layer.provideMerge(
      Layer.mergeAll(
        Logger.layer([Logger.consoleJson]),
        Layer.succeed(References.MinimumLogLevel, logLevel),
      ),
    ),
  );

/** Answers on its port until somebody stops it. */
const server = Layer.unwrap(
  Effect.gen(function* () {
    const settings = yield* environment;
    const { port, host } = settings;
    const self = ['0.0.0.0', '::'].includes(host) ? '127.0.0.1' : host;
    const { ownAddress = `http://${self}:${port}` } = settings;
    return Layer.effectDiscard(
      Console.log(`Server listening on http://localhost:${port}`),
    ).pipe(
      Layer.provide(listen(app({ ...settings, ownAddress }), settings)),
      Layer.provide(telemetry(settings)),
    );
  }),
);

/** Being asked to stop is no failure. */
const teardown: Runtime.Teardown = (exit, onExit) =>
  Exit.isFailure(exit) && Cause.hasInterruptsOnly(exit.cause)
    ? onExit(0)
    : Runtime.defaultTeardown(exit, onExit);

/** Start the server if this module is the main entry point, or it is run by PM2. */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  NodeRuntime.runMain(Layer.launch(server), { teardown });
}

/** The same without a port, for a server that has one already. */
class Answers extends Context.Service<
  Answers,
  (request: IncomingMessage, response: ServerResponse) => void
>()('marketplace/Answers') {
  static readonly layer = Layer.effect(
    Answers,
    Effect.gen(function* () {
      const settings = yield* environment;
      const scope = yield* Effect.scope;
      return yield* HttpRouter.toHttpEffect(app(settings)).pipe(
        Effect.provideService(HttpRouter.RouterConfig, routerConfig),
        Effect.flatMap((answer) =>
          NodeHttpServer.makeHandler(answer, { scope }),
        ),
        Effect.provide(telemetry(settings)),
      );
    }),
  ).pipe(Layer.provide(NodeHttpServer.layerHttpServices));
}

/** Starts with the first request, and is there until the process ends. */
const withoutPort = ManagedRuntime.make(Answers.layer);

/** What Vite's dev server passes requests on to. */
export const reqHandler = createNodeRequestHandler(
  async (request, response) => {
    const answer = await withoutPort.runPromise(Answers);
    answer(request, response);
  },
);
