import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { InstalledAppSource } from '@marketplace/entities/installed-app/contract';
import {
  InstalledApp,
  InstalledAppDraft,
  canInstalledAppBecome,
  installedAppTitle,
  selectInstalledApps,
} from '@marketplace/entities/installed-app/model';

import { InstalledAppRecord, makeInstalledApps } from './make-installed-apps';

/** Installed apps that live in memory. What people change stays until the server stops. */
export function createDemoInstalledAppSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): InstalledAppSource {
  const demo = connection.market(market);

  const settle = (item: InstalledAppRecord): InstalledApp => ({
    ...item,
    appName: demo.nameOf('app', item.appId),
    installedByName: demo.nameOf('user', item.installedById),
  });
  const table = demo.table<InstalledApp>(
    'installed-app',
    installedAppTitle,
    (start, chance) => makeInstalledApps(start, chance).map(settle),
  );

  return demoSource<InstalledApp, InstalledAppDraft, InstalledAppRecord>({
    label: 'installed app',
    table,
    select: selectInstalledApps,
    begin: (draft, id) => ({
      status: 'active',
      version: 0,
      askedFor: [],
      requests: 0,
      installedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canInstalledAppBecome,
  });
}
