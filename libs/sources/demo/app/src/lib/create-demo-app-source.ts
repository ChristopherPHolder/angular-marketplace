import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  App,
  APP_KIND,
  AppDraft,
  appProblem,
} from '@marketplace/entities/app/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { AppRecord, makeApps } from './make-apps';

/** Apps that live in memory. What people change stays until the server stops. */
export function createDemoAppSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<App, AppDraft> {
  const demo = connection.market(market);

  const settle = (item: AppRecord): App => ({
    ...item,
    developerName: demo.nameOf('user', item.developerId),
  });
  const table = demo.tableOf(APP_KIND, makeApps, settle);

  return demoSource<App, AppDraft, AppRecord>({
    kind: APP_KIND,
    table,
    begin: (draft, id) => ({
      status: 'draft',
      version: 0,
      versions: [],
      installs: 0,
      rating: 0,
      reviews: 0,
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    problem: (after) => appProblem(after),
  });
}
