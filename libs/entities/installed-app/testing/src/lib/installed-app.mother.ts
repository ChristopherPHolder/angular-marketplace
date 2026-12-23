import type { InstalledApp } from '@marketplace/entities/installed-app/model';

/**
 * Believable installed apps, the same every time. Say only what the test is about:
 * `installedAppMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const installedAppMother = {
  build: (changes: Partial<InstalledApp> = {}): InstalledApp => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<InstalledApp> = {},
  ): readonly InstalledApp[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): InstalledApp {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'asks', 'paused', 'removed'] as const, n),
    appId: `demo:${(n % 7) + 1}`,
    appName: pick(
      ['Parcel Pilot', 'Ledger Link', 'Review Radar', 'Stock Sense'],
      n,
    ),
    installedById: `demo:${(n % 7) + 1}`,
    installedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    version: between(1, 9, n),
    permissions: someOf(['listings.read', 'orders.read', 'orders.write'], n),
    askedFor: someOf(['orders.write'], n),
    settings: { carrier: 'Pellworth Post' },
    requests: between(0, 9000, n),
    installedAt: daysFromStart(between(-300, 0, n)),
    lastUsedAt: n % 4 === 3 ? undefined : daysFromStart(between(-9, 0, n)),
  };
}
