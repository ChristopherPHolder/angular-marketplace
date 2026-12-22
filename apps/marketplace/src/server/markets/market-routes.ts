import { FastifyPluginAsync } from 'fastify';
import {
  ChangeListeners,
  EntityChange,
  entityRoutes,
  historyRoutes,
} from '@marketplace/server/entities';
<<<<<<< HEAD
import { RequestStore, requestRoutes } from '@marketplace/server/requests';
import { SearchIndexes, searchRoutes } from '@marketplace/server/search';
import { settingsRoutes } from '@marketplace/server/settings';
import {
  configurationRoutes,
  versionRoutes,
} from '@marketplace/server/publishing';
import { registerAreaPlugins } from '@marketplace/server/plugins';
=======
import { anyObject } from '@marketplace/server/http';
import { requestRoutes } from '../requests/request-routes';
import { RequestStore } from '../requests/request-store';
import { SearchIndexes } from '../search/search-indexes';
import { searchRoutes } from '../search/search-routes';
import { settingsRoutes } from '../settings/settings-routes';
import { versionRoutes } from '../versions/version-routes';
import { translate } from '@marketplace/server/texts';
import { AreaMarket, registerAreaPlugins } from '@marketplace/server/plugins';
>>>>>>> dc23c8205 (feat(server): what an area writes is in the history, and people hear about it)
import { areaPlugins } from '../registry/area-plugins';
import { OpenMarket, marketInAddress } from '@marketplace/server/open-market';
import { createAreaMarket } from './area-market';

export interface MarketRoutesOptions {
  readonly markets: ReadonlyMap<string, OpenMarket>;
  readonly requests: RequestStore;
  readonly onChange: (change: EntityChange) => void;
  /** Where areas listen. It gets what happens by itself as well. */
  readonly listeners: ChangeListeners;
}

/** Everything under `/markets/:market`. */
export const marketRoutes: FastifyPluginAsync<MarketRoutesOptions> = async (
  app,
  { markets, requests, onChange, listeners },
) => {
  app.addHook('onRequest', marketInAddress(markets));

<<<<<<< HEAD
  await app.register(configurationRoutes);
=======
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

  const indexes = new SearchIndexes();
  const announce = (change: EntityChange) => {
    if (change.kind === 'listing') indexes.forget(change.market);
    onChange(change);
  };
  const forAreas = new WeakMap<OpenMarket, AreaMarket>();
  const areaMarketOf = (market: OpenMarket): AreaMarket => {
    const known = forAreas.get(market) ?? createAreaMarket(market, announce);
    forAreas.set(market, known);
    return known;
  };
>>>>>>> dc23c8205 (feat(server): what an area writes is in the history, and people hear about it)
  await registerAreaPlugins(app, areaPlugins, {
    marketOf: ({ market }) => areaMarketOf(market),
    markets: () => [...markets.values()].map(areaMarketOf),
    listen: (hear) =>
      listeners.add(({ market, visitor, ...change }) =>
        hear({ ...change, by: visitor }, areaMarketOf(market)),
      ),
  });
  await app.register(requestRoutes, { prefix: '/requests', store: requests });
  await app.register(settingsRoutes, { prefix: '/settings' });
  await app.register(historyRoutes, { prefix: '/history' });
  await app.register(versionRoutes);
  await app.register(searchRoutes, { indexes });
<<<<<<< HEAD
  await app.register(entityRoutes, {
    onChange: (change) => {
      indexes.hear(change);
      onChange(change);
    },
  });
=======
  await app.register(entityRoutes, { onChange: announce });
>>>>>>> dc23c8205 (feat(server): what an area writes is in the history, and people hear about it)
};
