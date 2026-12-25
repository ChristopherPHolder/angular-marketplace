import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  INSTALLED_APP_KIND,
  InstalledApp,
  InstalledAppDraft,
} from '@marketplace/entities/installed-app/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { InstalledAppRecord, makeInstalledApps } from './make-installed-apps';

/** Installed apps that live in memory. What people change stays until the server stops. */
export function createDemoInstalledAppSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<InstalledApp, InstalledAppDraft> {
  const demo = connection.market(market);

  const settle = (item: InstalledAppRecord): InstalledApp => ({
    ...item,
    appName: demo.nameOf('app', item.appId),
    installedByName: demo.nameOf('user', item.installedById),
  });
  const table = demo.tableOf(INSTALLED_APP_KIND, makeInstalledApps, settle);

  return demoSource<InstalledApp, InstalledAppDraft, InstalledAppRecord>({
    kind: INSTALLED_APP_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'active',
      version: 0,
      askedFor: [],
      requests: 0,
      installedAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
