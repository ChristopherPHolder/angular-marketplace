import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, WORLD_APPS } from '@marketplace/sources/made-up/world';
import type { InstalledApp } from '@marketplace/entities/installed-app/model';

/** Without what is worked out each time: names that follow from the rest. */
export type InstalledAppRecord = Omit<
  InstalledApp,
  'appName' | 'installedByName'
>;

/** The number of the app and how it is doing. */
const INSTALLED = [
  [1, 'active'],
  [2, 'active'],
  [4, 'asks'],
  [3, 'active'],
  [7, 'paused'],
  [13, 'active'],
  [6, 'removed'],
] as const;

/** Installed apps on the first day, the same ones every time the server starts. */
export function makeInstalledApps(
  demo: DemoStart,
  chance: Chance,
): readonly InstalledAppRecord[] {
  return INSTALLED.map(([appNumber, status], index) => {
    const app = WORLD_APPS[appNumber - 1];
    const asks = status === 'asks';
    return {
      id: `demo:${index + 1}`,
      status,
      appId: app.id,
      installedById: chance.pick(['demo:3', 'demo:27', 'demo:54']),
      version: chance.between(1, 3),
      permissions: asks ? app.permissions.slice(0, 1) : app.permissions,
      askedFor: asks ? app.permissions.slice(1) : [],
      settings: {},
      requests: status === 'active' ? chance.between(40, 8_000) : 0,
      installedAt: demo.at(-chance.between(20, 300)),
      lastUsedAt:
        status === 'active'
          ? demo.at(-chance.next())
          : demo.at(-chance.between(9, 60)),
    };
  });
}
