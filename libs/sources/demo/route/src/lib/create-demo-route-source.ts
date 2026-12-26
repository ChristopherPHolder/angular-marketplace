import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Route,
  ROUTE_KIND,
  RouteDraft,
  routeProblem,
} from '@marketplace/entities/route/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { RouteRecord, makeRoutes } from './make-routes';

/** Rounds that live in memory. What people change stays until the server stops. */
export function createDemoRouteSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Route, RouteDraft> {
  const demo = connection.market(market);

  const settle = (item: RouteRecord): Route => ({
    ...item,
    vehicleName: item.vehicleId
      ? demo.nameOf('vehicle', item.vehicleId)
      : undefined,
    userName: item.userId ? demo.nameOf('user', item.userId) : undefined,
  });
  const table = demo.tableOf(ROUTE_KIND, makeRoutes, settle);

  return demoSource<Route, RouteDraft, RouteRecord>({
    kind: ROUTE_KIND,
    table,
    begin: (draft, id) => ({ status: 'planned', ...draft, id }),
    settle,
    problem: (after) => routeProblem(after),
  });
}
