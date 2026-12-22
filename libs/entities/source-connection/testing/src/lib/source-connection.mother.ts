import type { SourceConnection } from '@marketplace/entities/source-connection/model';

/**
 * Believable connected sources, the same every time. Say only what the test is about:
 * `sourceConnectionMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const sourceConnectionMother = {
  build: (changes: Partial<SourceConnection> = {}): SourceConnection => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<SourceConnection> = {},
  ): readonly SourceConnection[] =>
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

function create(n: number): SourceConnection {
  return {
    id: `demo:${n + 1}`,
    status: pick(['connected', 'setup', 'failing', 'off'] as const, n),
    name: numbered(['Our shop', 'Nightly file', 'Payments'], n),
    source: pick(['commerce-platform', 'dealer-feed', 'payment-provider'], n),
    marketId: `demo:${(n % 7) + 1}`,
    marketName: pick(['Alder Homes', 'Second Orbit', 'Harbour Goods'], n),
    provides: someOf(['listing', 'order', 'user', 'payment', 'review'], n),
    address: pick(
      ['https://shop.invalid/api', 'https://files.invalid/feed'],
      n,
    ),
    keyHint:
      n % 4 === 3 ? undefined : pick(['Ends in 7f2a', 'Ends in c019'], n),
    schedule: pick(['live', 'hourly', 'nightly'] as const, n),
    items: between(10, 20000, n),
    successRate: between(70, 100, n),
    milliseconds: between(40, 1800, n),
    lastError:
      n % 4 === 3
        ? undefined
        : pick(['No answer in time', 'The key was refused'], n),
    lastRunAt: n % 4 === 3 ? undefined : daysFromStart(between(-2, 0, n)),
  };
}
