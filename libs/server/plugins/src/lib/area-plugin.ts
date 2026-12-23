import { FastifyInstance, FastifyPluginAsync, FastifyRequest } from 'fastify';
import { ListRequest } from '@marketplace/core/api/util';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Body } from '@marketplace/server/http';
import { Visitor } from '@marketplace/server/session';

/** An order, a listing or anything else, with its source in the id: `demo:12`. */
export interface MarketItem extends Body {
  readonly id: string;
}

/**
 * Everything the market knows, from all of its sources. Nobody checks who is
 * asking: a route does that before it answers with any of it.
 */
export interface MarketItems {
  all(kind: string, request?: ListRequest): Promise<readonly MarketItem[]>;
  /** In the order asked for, without what doesn't exist. */
  find(kind: string, ids: readonly string[]): Promise<readonly MarketItem[]>;
  /** Fails with a 404 if it doesn't exist. */
  findOne(kind: string, id: string): Promise<MarketItem>;
  /**
   * For what a browser can't make itself, such as an offer with a price we
   * worked out. Whoever is asking has to stand in it.
   */
  create(kind: string, draft: Body): Promise<MarketItem>;
  /**
   * Whoever keeps this kind of thing, for what only they can do in one step, such
   * as holding seats: `service<PlaceDesk>('ticket')`. Missing when nobody does.
   */
  service<Contract>(kind: string): Contract | undefined;
}

/** The market a request is about, as far as an area needs it. */
export interface AreaMarket {
  readonly configuration: MarketConfiguration;
  readonly data: MarketItems;
  /** For what staff do that isn't a change of an entity. */
  readonly audit: { add(visitor: Visitor, did: string, toWhat: string): void };
}

export interface AreaPluginOptions {
  /** The same object for every request to a market, so it can be a key. */
  readonly marketOf: (request: FastifyRequest) => AreaMarket;
}

/** The routes of an area, in its own library `<area>/server`. */
export type AreaPlugin = FastifyPluginAsync<AreaPluginOptions>;

export interface RegisteredAreaPlugin {
  readonly area: string;
  readonly plugin: AreaPlugin;
}

/** Each of them below `/areas/<area>`, where no entity can be in the way. */
export async function registerAreaPlugins(
  app: FastifyInstance,
  plugins: readonly RegisteredAreaPlugin[],
  options: AreaPluginOptions,
): Promise<void> {
  for (const { area, plugin } of plugins) {
    await app.register(plugin, { ...options, prefix: `/areas/${area}` });
  }
}
