import type { InstalledApp } from './installed-app';
import {
  canInstalledAppBecome,
  isInstalledAppOpen,
  mayInstalledApp,
  nextInstalledAppStatuses,
} from './installed-app-rules';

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
const create = (changes: Partial<InstalledApp> = {}): InstalledApp => ({
  ...installedApp,
  ...changes,
});

describe('the rules of an installed app', () => {
  it('goes from active only where it may', () => {
    const one = create({ status: 'active' });

    expect(nextInstalledAppStatuses(one)).toEqual([
      'paused',
      'asks',
      'removed',
    ]);
    expect(canInstalledAppBecome(one, 'paused')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isInstalledAppOpen(create({ status: 'asks' }))).toBe(true);
    expect(isInstalledAppOpen(create({ status: 'removed' }))).toBe(false);
  });

  it('may do what was agreed, and nothing it only asks for', () => {
    const app = create({
      status: 'asks',
      permissions: ['orders.read'],
      askedFor: ['orders.write'],
    });

    expect(mayInstalledApp(app, 'orders.read')).toBe(true);
    expect(mayInstalledApp(app, 'orders.write')).toBe(false);
    expect(mayInstalledApp({ ...app, status: 'paused' }, 'orders.read')).toBe(
      false,
    );
  });
});
