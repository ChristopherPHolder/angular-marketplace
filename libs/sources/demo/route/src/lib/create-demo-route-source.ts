import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { RouteSource } from '@marketplace/entities/route/contract';
import {
  Route,
  RouteDraft,
  canRouteBecome,
  routeTitle,
  selectRoutes,
  routeProblem,
} from '@marketplace/entities/route/model';

import { RouteRecord, makeRoutes } from './make-routes';

/** Rounds that live in memory. What people change stays until the server stops. */
export function createDemoRouteSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): RouteSource {
  const demo = connection.market(market);

  const settle = (item: RouteRecord): Route => ({
    ...item,
    vehicleName: item.vehicleId
      ? demo.nameOf('vehicle', item.vehicleId)
      : undefined,
    userName: item.userId ? demo.nameOf('user', item.userId) : undefined,
  });
  const table = demo.table<Route>('route', routeTitle, (start, chance) =>
    makeRoutes(start, chance).map(settle),
  );

  return demoSource<Route, RouteDraft, RouteRecord>({
    label: 'round',
    table,
    select: selectRoutes,
    begin: (draft, id) => ({ status: 'planned', ...draft, id }),
    settle,

    canBecome: canRouteBecome,
    problem: (after) => routeProblem(after),
  });
}
