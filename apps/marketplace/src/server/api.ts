import { Effect, Layer } from 'effect';
import { agentRoutes } from '@marketplace/server/agents';
import {
  entityRoutes,
  followUpAndTell,
  historyRoutes,
  lateSales,
} from '@marketplace/server/entities';
import { DescribedEndpoints, unknownAddresses } from '@marketplace/server/http';
import {
  LiveHub,
  liveUpdates,
  remindAboutSale,
} from '@marketplace/server/live';
import { madeUpPeople } from '@marketplace/server/made-up-people';
import { mapRoutes } from '@marketplace/server/maps';
import { MediaStore, mediaRoutes } from '@marketplace/server/media';
import {
  InMarket,
  ChangeChecks,
  EntityChanges,
  onEntityChanges,
} from '@marketplace/server/open-market';
import {
  FirstOf,
  PersonalBook,
  groupPrices,
  personalRoutes,
} from '@marketplace/server/personalisation';
import { InAreaMarket } from '@marketplace/server/plugins';
import {
  configurationRoutes,
  marketListRoutes,
  versionRoutes,
} from '@marketplace/server/publishing';
import { reportRoutes } from '@marketplace/server/reports';
import { RequestStore, requestRoutes } from '@marketplace/server/requests';
import {
  SearchIndexes,
  searchAlerts,
  searchRoutes,
} from '@marketplace/server/search';
import { FromVisitor } from '@marketplace/server/session';
import { settingsRoutes } from '@marketplace/server/settings';
import { sessionRoutes } from '@marketplace/server/sign-in';
import { Traffic, trackingRoutes } from '@marketplace/server/tracking';
import { DemoPerson, demoPeopleRoute } from './demo-people';
import { areaServices } from './markets/area-markets';
import { areaPlugins } from './registry/area-plugins';

export interface ApiOptions {
  /** Who a demo can be tried as. Nobody, where real people sign in. */
  readonly demoPeople?: readonly DemoPerson[];
  /** Others bid, buy and answer while somebody looks. Never where people do that themselves. */
  readonly isLively?: boolean;
  /** Markets with real people in them. Nobody and nothing is made up there. */
  readonly hasRealPeople?: (market: string) => boolean;
  /** What people of a market have saved from the start. */
  readonly personalOf?: FirstOf;
}

/** The same for every market. */
const sharedRoutes = Layer.mergeAll(
  sessionRoutes,
  liveUpdates,
  marketListRoutes,
  mapRoutes,
  Layer.provide(Layer.merge(mediaRoutes, agentRoutes), MediaStore.layer()),
);

/** Everything under `/markets/:market`. */
const marketRoutes = (personalOf?: FirstOf) =>
  Layer.mergeAll(
    configurationRoutes,
    versionRoutes,
    settingsRoutes,
    historyRoutes,
    entityRoutes,
    Layer.provide(requestRoutes, RequestStore.layer),
    Layer.provide(
      Layer.mergeAll(searchRoutes, searchAlerts),
      SearchIndexes.layer,
    ),
    Layer.provide(
      Layer.mergeAll(personalRoutes, groupPrices),
      PersonalBook.layerOf(personalOf),
    ),
  );

const areaRoutes = areaPlugins
  .reduce<
    Layer.Layer<never, never, AreaNeeds>
  >((all, { layer }) => Layer.merge(all, layer), Layer.empty)
  .pipe(Layer.provide(InAreaMarket.layer), Layer.provide(areaServices));

type AreaNeeds = Layer.Services<(typeof areaPlugins)[number]['layer']>;

const remindersOfLateSales = Layer.unwrap(
  Effect.map(LiveHub, (hub) =>
    lateSales({
      remind: (market, order) =>
        Effect.provideService(remindAboutSale(market, order), LiveHub, hub),
    }),
  ),
);

/** The backend for this one frontend: everything under `/api`. */
export const api = ({
  demoPeople = [],
  isLively = false,
  hasRealPeople,
  personalOf,
}: ApiOptions) =>
  Layer.mergeAll(
    sharedRoutes,
    demoPeopleRoute(demoPeople),
    Layer.mergeAll(trackingRoutes, reportRoutes({ hasRealPeople })).pipe(
      Layer.provide(Traffic.layer),
    ),
    marketRoutes(personalOf),
    areaRoutes,
    unknownAddresses,
    onEntityChanges(followUpAndTell),
    remindersOfLateSales,
    isLively
      ? madeUpPeople({
          played: demoPeople.map(({ id }) => id),
          staysOutOf: hasRealPeople,
        })
      : Layer.empty,
  ).pipe(
    Layer.provideMerge(LiveHub.layer),
    Layer.provide([
      FromVisitor.layer,
      InMarket.layer,
      EntityChanges.layer,
      ChangeChecks.layer,
    ]),
    // All routes say what they do, and agents find it here.
    Layer.provide(Layer.sync(DescribedEndpoints, () => [])),
  );
