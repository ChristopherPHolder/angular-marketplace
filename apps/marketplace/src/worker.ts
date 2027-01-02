// First, so that Angular knows its app before anything asks for it.
import { angular } from './worker/angular';
import { Effect, Layer, Logger, References } from 'effect';
import { HttpServer } from 'effect/http';
import { WorkerEntrypoint, env } from 'cloudflare:workers';
import { WHOLE_PAGES } from '@marketplace/core/configuration/util';
import { environment } from './server/environment';
import { askOwn, marketplaceAnew } from './server/marketplace-anew';
import { chosenMarkets, optionsFor } from './server/marketplace-for';
import type { PageContext } from './server/own-address';
import { renderingAsAsked } from './server/rendering';
import { d1Records } from './worker/d1-records';
import { fromAnybody, keptFor, marketOfShared } from './worker/kept-answers';
import { MARKETS_FOLDER, marketFiles } from './worker/market-files';

/** The later one counts: the services of Effect come with a disk that is empty. */
const services = Layer.merge(HttpServer.layerServices, marketFiles);

/**
 * The marketplace on Cloudflare. A Worker is not there between two requests
 * and there can be many of it, so it keeps nothing: every request reads what
 * it needs from D1, and what it changed is written there before the answer
 * goes out. `marketplaceAnew` says how.
 */
const start = Effect.gen(function* () {
  // Made-up people bid and answer between two requests, and nothing is there then.
  const settings = {
    ...(yield* environment),
    isLively: false,
    marketsFolder: MARKETS_FOLDER,
  };
  const chosen = yield* chosenMarkets(settings);
  const database = d1Records(env.DATA);
  // A page leaves here whole, after what it changed is written, so nothing
  // is gained by drawing it in parts. That only costs time, which is paid for.
  const told = settings.rendering ?? WHOLE_PAGES;
  const pages = renderingAsAsked(angular, told);
  /** How old an answer may be, where a market says so. */
  const mayBeOld = new Map(
    chosen.flatMap(({ configuration: { market, rendering } }) =>
      rendering?.mayBeOld ? [[market, rendering.mayBeOld]] : [],
    ),
  );
  const answer = marketplaceAnew({
    database,
    markets: chosen.map(({ configuration }) => configuration.market),
    optionsFor: (storage, ownAddress) => {
      // Everything made up happened shortly before the first request ever.
      const demo = storage.records<string>('demo');
      const firstDay = demo.get('first-day') ?? new Date().toISOString();
      if (!demo.get('first-day')) demo.set('first-day', firstDay);
      return optionsFor(settings, chosen, {
        storage,
        firstDay: new Date(firstDay),
        pages: {
          rendering: told,
          // A Worker never sees a request of Node.
          draw: (request, market, rendering) =>
            pages.handle(request as Request, {
              ownAddress,
              market,
              rendering,
            } satisfies PageContext),
        },
        // Cloudflare packs what it sends.
        isPacked: false,
      });
    },
    services,
    around: Layer.mergeAll(
      Logger.layer([Logger.consoleJson]),
      Layer.succeed(References.MinimumLogLevel, settings.logLevel),
    ),
  });
  return { answer, mayBeOld };
}).pipe(Effect.provide(services));

/** Read once, with the first request: the settings, and which markets there are. No data. */
const started = Effect.runSync(Effect.cached(start));

const toTheWorld = globalThis.fetch;

/** What a page asks its own server for is answered right here. */
globalThis.fetch = (input, init) => {
  const request = new Request(input, init);
  return askOwn(request) ?? toTheWorld(request);
};

/** Only asked for what Cloudflare hasn't kept: see `alchemy.run.ts`. */
export class Kept extends WorkerEntrypoint {
  async fetch(request: Request): Promise<Response> {
    const { answer, mayBeOld } = await Effect.runPromise(started);
    const minutes = mayBeOld.get(marketOfShared(request) ?? '') ?? 0;
    return keptFor(minutes, await answer(request));
  }
}

/**
 * In front of everything, and never kept itself. It is there to tell apart what
 * is the same for everybody, which Cloudflare can't see from a cookie.
 */
export default {
  fetch: async (request: Request, _env: unknown, { exports }: Surroundings) => {
    const { answer, mayBeOld } = await Effect.runPromise(started);
    const market = marketOfShared(request);
    return market && mayBeOld.has(market)
      ? exports.Kept.fetch(fromAnybody(request))
      : answer(request);
  },
};

interface Surroundings {
  /** The other ways into this Worker. */
  readonly exports: {
    readonly Kept: { fetch(request: Request): Promise<Response> };
  };
}
