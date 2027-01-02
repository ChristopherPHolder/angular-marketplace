import { Effect, Layer, Redacted } from 'effect';
import { HttpMiddleware, HttpPlatform, HttpRouter } from 'effect/http';
import { AuthSecret } from '@marketplace/server/agents';
import { expandModules } from '@marketplace/server/domains';
import { securityHeaders } from '@marketplace/server/http';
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
  /** Signs what agents get in with. */
  readonly authSecret?: Redacted.Redacted;
  readonly pages?: PagesOptions;
  /** Where the markets of your own are, with their pictures. */
  readonly marketsFolder?: string;
  /** Not where a proxy in front packs every answer anyway. */
  readonly isPacked?: boolean;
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
  authSecret,
  pages,
  marketsFolder,
  isPacked = true,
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
    isPacked ? compressed : Layer.empty,
  ).pipe(
    Layer.provide([
      Markets.layer({ definitions: markets, sourcesFor, expandModules }),
      Sessions.layer(sessions),
      Layer.succeed(AuthSecret, authSecret),
    ]),
  );

/** Ids of other systems can be long. */
export const routerConfig = { maxParamLength: 300 };
