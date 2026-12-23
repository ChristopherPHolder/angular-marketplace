import { FastifyPluginAsync } from 'fastify';
import {
  EntityChange,
  entityRoutes,
  historyRoutes,
} from '@marketplace/server/entities';
import { RequestStore, requestRoutes } from '@marketplace/server/requests';
import { SearchIndexes, searchRoutes } from '@marketplace/server/search';
import { settingsRoutes } from '@marketplace/server/settings';
import {
  configurationRoutes,
  versionRoutes,
} from '@marketplace/server/publishing';
import { registerAreaPlugins } from '@marketplace/server/plugins';
import { areaPlugins } from '../registry/area-plugins';
import { OpenMarket, marketInAddress } from '@marketplace/server/open-market';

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
  app.addHook('onRequest', marketInAddress(markets));

  await app.register(configurationRoutes);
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
      indexes.hear(change);
      onChange(change);
    },
  });
};
