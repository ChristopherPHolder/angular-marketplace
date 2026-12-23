import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { AppSource } from '@marketplace/entities/app/contract';
import {
  App,
  AppDraft,
  canAppBecome,
  appTitle,
  selectApps,
  appProblem,
} from '@marketplace/entities/app/model';

import { AppRecord, makeApps } from './make-apps';

/** Apps that live in memory. What people change stays until the server stops. */
export function createDemoAppSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): AppSource {
  const demo = connection.market(market);

  const settle = (item: AppRecord): App => ({
    ...item,
    developerName: demo.nameOf('user', item.developerId),
  });
  const table = demo.table<App>('app', appTitle, (start, chance) =>
    makeApps(start, chance).map(settle),
  );

  return demoSource<App, AppDraft, AppRecord>({
    label: 'app',
    table,
    select: selectApps,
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

    canBecome: canAppBecome,
    problem: (after) => appProblem(after),
  });
}
