import type { FileSystem, Layer, Path } from 'effect';
import type { Etag, HttpPlatform, HttpRouter } from 'effect/http';
import type { FromVisitor } from '@marketplace/server/session';
import type { KeptData } from '@marketplace/server/storage';
import type { AreaMarkets, InAreaMarket } from './area-markets';
import type { MarketChanges, WishChecks } from './market-changes';

/** What the server has for every area. */
export type AreaServices =
  | AreaMarkets
  | MarketChanges
  | WishChecks
  | FromVisitor
  | InAreaMarket
  // What has to outlive a restart. Begin a name with the market and the area.
  | KeptData
  | HttpRouter.HttpRouter
  // What answers over HTTP need themselves.
  | Etag.Generator
  | FileSystem.FileSystem
  | HttpPlatform.HttpPlatform
  | Path.Path;

/**
 * What an area does on the server, in its own library `<area>/server`: its
 * endpoints, and whatever happens there without a request.
 */
export interface AreaPlugin {
  /** Such as `purchase`. */
  readonly area: string;
  readonly layer: Layer.Layer<never, never, AreaServices>;
}

/** Where the endpoints of an area begin, and no entity can be in the way. */
export const areaPath = <const Area extends string>(area: Area) =>
  `/api/markets/:market/areas/${area}` as const;
