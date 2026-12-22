import { FastifyPluginAsync } from 'fastify';
import { EntityChange, entityRoutes } from '../data/entity-routes';
import { HttpError, anyObject } from '@marketplace/server/http';
import { historyRoutes } from '../history/history-routes';
import { requestRoutes } from '../requests/request-routes';
import { RequestStore } from '../requests/request-store';
import { SearchIndexes } from '../search/search-indexes';
import { searchRoutes } from '../search/search-routes';
import { settingsRoutes } from '../settings/settings-routes';
import { versionRoutes } from '../versions/version-routes';
import { translate } from '@marketplace/server/texts';
import { registerAreaPlugins } from '@marketplace/server/plugins';
import { areaPlugins } from '../registry/area-plugins';
import { OpenMarket } from './open-market';

declare module 'fastify' {
  interface FastifyRequest {
    /** The market in the address. Only below `/markets/:market`. */
    market: OpenMarket;
  }
}

/**
 * The same for everybody, so a proxy may keep it for a moment. A browser asks
 * again: whoever just published something wants to see it.
 */
const PUBLIC = 'public, max-age=0, s-maxage=60, stale-while-revalidate=600';

const text = { type: 'string' } as const;
const list = { type: 'array', items: anyObject } as const;
const values = { type: 'object', additionalProperties: text } as const;

/** Everything a browser gets to know about a market. Never where its data comes from. */
const configuration = {
  type: 'object',
  properties: {
    market: text,
    name: text,
    language: text,
    currency: text,
    theme: values,
    texts: values,
    modules: { type: 'array', items: text },
    catalog: anyObject,
    things: anyObject,
    navigation: list,
    frame: text,
    frameOptions: anyObject,
    pages: anyObject,
    interactions: values,
    notifications: list,
    experiments: values,
  },
} as const;

export interface MarketRoutesOptions {
  readonly markets: ReadonlyMap<string, OpenMarket>;
  readonly requests: RequestStore;
  readonly onChange: (change: EntityChange) => void;
}

/** Everything under `/markets/:market`. */
export const marketRoutes: FastifyPluginAsync<MarketRoutesOptions> = async (
  app,
  { markets, requests, onChange },
) => {
  app.addHook('onRequest', async (request) => {
    const market = markets.get((request.params as { market: string }).market);
    if (!market) throw new HttpError(404, "This market doesn't exist");
    request.market = market;
  });

  app.get(
    '/configuration',
    { schema: { response: { 200: configuration } } },
    async ({ market }, reply) => {
      const { configuration } = market;
      // With every text of its language, because the app asks for no more of it.
      const { texts } = await translate(market, configuration.language);
      reply.header('Cache-Control', PUBLIC);
      return { ...configuration, texts };
    },
  );

  app.get<{ Params: { language: string } }>(
    '/texts/:language',
    {
      schema: {
        response: {
          200: {
            type: 'object',
            properties: { language: text, texts: values },
          },
        },
      },
    },
    async ({ market, params }, reply) => {
      const translation = await translate(market, params.language);
      reply.header('Cache-Control', PUBLIC);
      return translation;
    },
  );

  await registerAreaPlugins(app, areaPlugins, {
    marketOf: ({ market }) => market,
  });
  await app.register(requestRoutes, { prefix: '/requests', store: requests });
  await app.register(settingsRoutes, { prefix: '/settings' });
  await app.register(historyRoutes, { prefix: '/history' });
  await app.register(versionRoutes);
  const indexes = new SearchIndexes();
  await app.register(searchRoutes, { indexes });
  await app.register(entityRoutes, {
    onChange: (change) => {
      if (change.kind === 'listing') indexes.forget(change.market);
      onChange(change);
    },
  });
};
