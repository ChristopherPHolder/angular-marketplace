import type { ApiKey } from '@marketplace/entities/api-key/model';

/**
 * Believable api keys, the same every time. Say only what the test is about:
 * `apiKeyMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const apiKeyMother = {
  build: (changes: Partial<ApiKey> = {}): ApiKey => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<ApiKey> = {}): readonly ApiKey[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): ApiKey {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'revoked'] as const, n),
    name: numbered(
      ['Price import', 'Nightly backup', 'Our website', 'Trying things out'],
      n,
    ),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    appId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    appName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Parcel Pilot', 'Ledger Link', 'Review Radar', 'Stock Sense'],
            n,
          ),
    mode: pick(['test', 'live'] as const, n),
    hint: pick(['mk_test_7f…a1c4', 'mk_live_02…9be7'], n),
    scopes: someOf(['listings.read', 'orders.read', 'orders.write'], n),
    addresses: someOf(['203.0.113.7', '198.51.100.24'], n),
    requestsPerMinute: between(30, 600, n),
    requests: between(0, 9000, n),
    createdAt: daysFromStart(between(-300, 0, n)),
    expiresAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 300, n)),
    lastUsedAt: n % 4 === 3 ? undefined : daysFromStart(between(-9, 0, n)),
  };
}
