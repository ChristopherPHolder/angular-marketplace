import { FastifyPluginAsync } from 'fastify';
import {
  ChangeChecks,
  ChangeListeners,
  EntityChange,
  entityRoutes,
  historyRoutes,
} from '@marketplace/server/entities';
import { RequestStore, requestRoutes } from '@marketplace/server/requests';
import { SearchIndexes, searchRoutes } from '@marketplace/server/search';
import {
  PersonalBook,
  groupPriceCheck,
  personalRoutes,
} from '@marketplace/server/personalisation';
import { settingsRoutes } from '@marketplace/server/settings';
import {
  configurationRoutes,
  versionRoutes,
} from '@marketplace/server/publishing';
import { AreaMarket, registerAreaPlugins } from '@marketplace/server/plugins';
import { areaPlugins } from '../registry/area-plugins';
import { OpenMarket, marketInAddress } from '@marketplace/server/open-market';
import { SignOutPerson, TellPerson, createAreaMarket } from './area-market';

export interface MarketRoutesOptions {
  readonly markets: ReadonlyMap<string, OpenMarket>;
  readonly requests: RequestStore;
  readonly onChange: (change: EntityChange) => void;
  /** Where areas listen. It gets what happens by itself as well. */
  readonly listeners: ChangeListeners;
  readonly tell: TellPerson;
  readonly signOut: SignOutPerson;
  /** What people chose for themselves so far, and from the start. */
  readonly book: PersonalBook;
}

/** Everything under `/markets/:market`. */
export const marketRoutes: FastifyPluginAsync<MarketRoutesOptions> = async (
  app,
  { markets, requests, onChange, listeners, tell, signOut, book },
) => {
  app.addHook('onRequest', marketInAddress(markets));

  await app.register(configurationRoutes);
  const indexes = new SearchIndexes();
  const announce = (change: EntityChange) => {
    indexes.hear(change);
    onChange(change);
  };
  const forAreas = new WeakMap<OpenMarket, AreaMarket>();
  const areaMarketOf = (market: OpenMarket): AreaMarket => {
    const known =
      forAreas.get(market) ??
      createAreaMarket(market, announce, { tell, signOut });
    forAreas.set(market, known);
    return known;
  };
  const checks = new ChangeChecks();
  checks.add('order', groupPriceCheck(book));
  await registerAreaPlugins(app, areaPlugins, {
    marketOf: ({ market }) => areaMarketOf(market),
    markets: () => [...markets.values()].map(areaMarketOf),
    listen: (hear) =>
      listeners.add(({ market, visitor, ...change }) =>
        hear({ ...change, by: visitor }, areaMarketOf(market)),
      ),
    check: (kind, check) =>
      checks.add(kind, ({ market, visitor, ...wish }) =>
        check({ ...wish, by: visitor }, areaMarketOf(market)),
      ),
  });
  await app.register(requestRoutes, { prefix: '/requests', store: requests });
  await app.register(settingsRoutes, { prefix: '/settings' });
  await app.register(personalRoutes, { prefix: '/personal', book });
  await app.register(historyRoutes, { prefix: '/history' });
  await app.register(versionRoutes);
  await app.register(searchRoutes, { indexes });
  await app.register(entityRoutes, { onChange: announce, checks });
};
