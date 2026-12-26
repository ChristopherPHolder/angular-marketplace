import { createServer } from 'node:http';
import { NodeHttpServer } from '@effect/platform-node';
import { Effect, Layer } from 'effect';
import { HttpMiddleware, HttpPlatform, HttpRouter } from 'effect/http';
import { expandModules } from '@marketplace/server/domains';
import {
  TrustedProxies,
  behindProxies,
  securityHeaders,
} from '@marketplace/server/http';
import { LiveHub, connectionsEndFirst } from '@marketplace/server/live';
import { MarketDefinition } from '@marketplace/server/markets';
import { Markets, SourcesFor } from '@marketplace/server/open-market';
import { SessionLimits, Sessions } from '@marketplace/server/session';
import { ApiOptions, api } from './api';
import { findMovedIn, marketFiles } from './markets/market-folder';
import { PagesOptions, servePages } from './pages';

export interface MarketplaceOptions extends ApiOptions {
  readonly markets: readonly MarketDefinition[];
  readonly sourcesFor: SourcesFor;
  readonly sessions?: SessionLimits;
  readonly pages?: PagesOptions;
  /** Where the markets of your own are, with their pictures. */
  readonly marketsFolder?: string;
}

/** Pages, answers and files alike: a page is a tenth of its size after it. */
const compressed = HttpRouter.middleware(
  Effect.map(
    HttpPlatform.HttpPlatform,
    (platform) => (answer) =>
      HttpMiddleware.compression()(answer).pipe(
        Effect.provideService(HttpPlatform.HttpPlatform, platform),
      ),
  ),
  { global: true },
);

/** The one server of this app: its data under `/api`, and its pages. */
export const marketplace = ({
  markets,
  sourcesFor,
  sessions,
  pages,
  marketsFolder,
  ...options
}: MarketplaceOptions) =>
  Layer.mergeAll(
    api(options),
    marketFiles(marketsFolder),
    pages
      ? Layer.unwrap(
          Effect.map(findMovedIn(marketsFolder), (findMoved) =>
            servePages(pages, findMoved),
          ),
        )
      : Layer.empty,
    securityHeaders,
    compressed,
  ).pipe(
    Layer.provide([
      Markets.layer({ definitions: markets, sourcesFor, expandModules }),
      Sessions.layer(sessions),
    ]),
  );

/** Ids of other systems can be long. */
export const routerConfig = { maxParamLength: 300 };

export interface ListenOptions {
  readonly port: number;
  readonly host: string;
  readonly trustProxy?: TrustedProxies;
}

/** Answers on a port. When it stops, it lets requests finish first. */
export const listen = <E, R>(
  app: Layer.Layer<LiveHub, E, R>,
  { port, host, trustProxy = false }: ListenOptions,
) =>
  connectionsEndFirst.pipe(
    Layer.provide(
      HttpRouter.serve(app, {
        routerConfig,
        middleware: behindProxies(trustProxy),
        disableListenLog: true,
      }),
    ),
    Layer.provideMerge(NodeHttpServer.layer(createServer, { port, host })),
  );
