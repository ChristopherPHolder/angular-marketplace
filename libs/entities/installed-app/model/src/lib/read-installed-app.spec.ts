import { readInstalledApp } from './read-installed-app';
import {
  installedAppWords,
  selectInstalledApps,
} from './select-installed-apps';
import type { InstalledApp } from './installed-app';

const installedApp: InstalledApp = {
  id: 'demo:1',
  status: 'active',
  appId: 'demo:1',
  appName: 'Somebody',
  installedById: 'demo:1',
  installedByName: 'Somebody',
  version: 1,
  permissions: ['listings.read'],
  askedFor: ['orders.write'],
  settings: { carrier: 'Pellworth Post' },
  requests: 0,
  installedAt: '2026-03-09T12:00:00Z',
};

describe(readInstalledApp, () => {
  it('reads what we send, and nothing else', () => {
    expect(readInstalledApp({ ...installedApp, surprise: true })).toEqual(
      installedApp,
    );
  });

  it('refuses it without appId', () => {
    expect(
      readInstalledApp({ ...installedApp, appId: undefined }),
    ).toBeUndefined();
    expect(
      readInstalledApp({ ...installedApp, status: 'made-up' }),
    ).toBeUndefined();
    expect(readInstalledApp('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readInstalledApp({ ...installedApp, lastUsedAt: Symbol() })).toEqual(
      installedApp,
    );
  });
});

describe(selectInstalledApps, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...installedApp,
      id: `demo:${id}`,
    }));
    const all = [installedApp, ...others];

    expect(installedAppWords(installedApp)).toContain('Somebody');
    expect(
      selectInstalledApps(all, { text: 'somebody', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectInstalledApps(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectInstalledApps(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
