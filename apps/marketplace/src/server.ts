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
  Redacted,
  References,
  Runtime,
} from 'effect';
import { FetchHttpClient, HttpRouter } from 'effect/http';
import { Otlp, OtlpSerialization } from 'effect/observability';
import { markets } from '@marketplace/server/markets';
import { KeptData } from '@marketplace/server/storage';
import {
  DEMO_PASSWORD,
  DEMO_PEOPLE,
} from '@marketplace/sources/demo/authentication';
import { bringsRecords } from '@marketplace/sources/demo/connection';
import { listen, marketplace, routerConfig } from './server/create-server';
import { Environment, environment } from './server/environment';
import { checkSeeds } from './server/markets/check-seeds';
import { chooseMarkets, withOwnAccounts } from './server/markets/own-markets';
import { plannedSources } from './server/markets/planned-sources';
import type { PageContext } from './server/own-address';

const angularApp = new AngularNodeAppEngine();

/** Everything this server answers, the way its environment wants it. */
const app = ({ isDemo, admin, ownAddress, ...settings }: Environment) =>
  Layer.unwrap(
    Effect.gen(function* () {
      const storage = yield* KeptData;
      const chosen = yield* chooseMarkets({
        builtIn: markets,
        serve: settings.markets,
        folder: settings.marketsFolder,
      });
      yield* checkSeeds(chosen);
      const chosenBy = new Map(
        chosen.map((one) => [one.configuration.market, one]),
      );
      const seedsOf = (market: string) => chosenBy.get(market)?.seeds;
      return marketplace({
        markets: isDemo ? chosen : withOwnAccounts(chosen),
        sourcesFor: plannedSources({
          storage,
          seedsOf,
          signIn: {
            isOpen: isDemo,
            admin: admin && {
              email: admin.email,
              password: Redacted.value(admin.password),
            },
            // There is no e-mail yet: whoever runs the server can pass it on.
            sendCode: (email, code) =>
              Console.log(`Code for ${email}: ${code}`),
          },
        }),
        personalOf: (market) => chosenBy.get(market)?.personal,
        marketsFolder: settings.marketsFolder,
        sessions: settings.sessions,
        demoPeople: isDemo
          ? DEMO_PEOPLE.map((person) => ({
              ...person,
              password: DEMO_PASSWORD,
            }))
          : [],
        isLively: settings.isLively,
        hasRealPeople: (market) => {
          const seeds = seedsOf(market);
          return seeds !== undefined && bringsRecords(seeds);
        },
        pages: {
          files: resolve(dirname(fileURLToPath(import.meta.url)), '../browser'),
          draw: (request) =>
            angularApp.handle(request, { ownAddress } satisfies PageContext),
        },
      });
    }),
  ).pipe(
    Layer.provide(
      settings.dataFile
        ? KeptData.layerFile(settings.dataFile)
        : KeptData.layerMemory,
    ),
  );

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
