import { Layer } from 'effect';
import { HttpRouter, HttpServer } from 'effect/http';
import { StaysUp } from '@marketplace/server/http';
import { PICTURE_FILES } from '@marketplace/server/media';
import {
  KeptData,
  RecordsDatabase,
  answerAnew,
  completed,
} from '@marketplace/server/storage';
import type { Storage } from '@marketplace/toolkit/storage';
import { MarketplaceOptions, marketplace, routerConfig } from './create-server';

export interface MarketplaceAnew {
  readonly database: RecordsDatabase;
  /** The addresses of the markets, to see which one a request is about. */
  readonly markets: readonly string[];
  /**
   * What the server of one request is made of.
   * @param ownAddress where a page it draws asks for its data: see `askOwn`
   */
  readonly optionsFor: (
    storage: Storage,
    ownAddress: string,
  ) => MarketplaceOptions;
  /** Files and the like. Without them there is no disk. */
  readonly services?: typeof HttpServer.layerServices;
  /** What every such server needs besides: where it writes its log. */
  readonly around?: Layer.Layer<never>;
}

type Handler = (request: Request) => Promise<Response>;

/** No address anybody can reach. Each request that is being answered has one. */
const OWN = '.marketplace.invalid';
const answering = new Map<string, Handler>();

/**
 * What a page asks its own server for while it is drawn: answered by the
 * server that draws it, from what that one has read. Nothing for any other
 * address.
 */
export function askOwn(request: Request): Promise<Response> | undefined {
  const { hostname } = new URL(request.url);
  if (!hostname.endsWith(OWN)) return undefined;
  const handler = answering.get(hostname);
  return handler
    ? handler(request)
    : Promise.resolve(new Response(null, { status: 503 }));
}

/** `/api/markets/boats/…`, or what the browser says where no address does. */
const IN_ADDRESS = /^\/api\/markets\/([^/]+)/;
/** The market somebody chose for the site. */
const CHOSEN = /(?:^|;\s*)market=([^;]+)/;

/**
 * The marketplace for where nothing is there between two requests, such as a
 * Cloudflare Worker: each request gets a server of its own, built on what the
 * database has, and gone afterwards. See `answerAnew`.
 */
export function marketplaceAnew({
  database,
  markets,
  optionsFor,
  services = HttpServer.layerServices,
  around = Layer.empty,
}: MarketplaceAnew): Handler {
  const about = (request: Request) => {
    const { pathname } = new URL(request.url);
    const named =
      IN_ADDRESS.exec(pathname)?.[1] ??
      request.headers.get('x-market') ??
      CHOSEN.exec(request.headers.get('cookie') ?? '')?.[1] ??
      // Its pages are below its address.
      pathname.split('/')[1];
    return markets.includes(named) ? named : '';
  };
  return answerAnew({
    database,
    about,
    wanted: (market) =>
      market ? { startingWith: [`${market}/`, `demo/${market}/`] } : {},
    isOnlyForNow: (name) => name.startsWith(PICTURE_FILES),
    answer: async (request, storage) => {
      const host = `${crypto.randomUUID()}${OWN}`;
      const { handler, dispose } = HttpRouter.toWebHandler(
        marketplace(optionsFor(storage, `https://${host}`)).pipe(
          Layer.provide([
            KeptData.layerOf(() => storage),
            Layer.succeed(StaysUp, false),
            services,
            around,
          ]),
        ),
        { routerConfig, disableLogger: true },
      );
      answering.set(host, handler);
      try {
        // Whoever writes the body may still ask this server.
        return await completed(await handler(request));
      } finally {
        answering.delete(host);
        await dispose();
      }
    },
  });
}
