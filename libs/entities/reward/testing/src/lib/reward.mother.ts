import type { Picture } from '@marketplace/core/media/util';
import type { Reward } from '@marketplace/entities/reward/model';

/**
 * Believable rewards, the same every time. Say only what the test is about:
 * `rewardMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const rewardMother = {
  build: (changes: Partial<Reward> = {}): Reward => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Reward> = {}): readonly Reward[] =>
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

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

/** Two shapes, so nothing has to be loaded. */
const drawing = (n: number): Picture => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><path fill="hsl(${(n * 47) % 360} 40% 75%)" d="M0 0h8v6H0z"/><circle cx="4" cy="3" r="${1 + (n % 3) / 2}" fill="hsl(${(n * 47 + 180) % 360} 40% 40%)"/></svg>`,
  )}`,
  alt: `Drawing ${n + 1}`,
  width: 800,
  height: 600,
});

function create(n: number): Reward {
  return {
    id: `demo:${n + 1}`,
    status: pick(['offered', 'draft', 'paused', 'gone'] as const, n),
    title: numbered(
      ['Free delivery', 'A coffee at the counter', 'Ten off your next order'],
      n,
    ),
    description:
      n % 4 === 3
        ? undefined
        : pick(['Valid for one order.', 'Show it at any store.'], n),
    points: between(50, 2000, n),
    picture: n % 4 === 3 ? undefined : drawing(n),
    kind: pick(['voucher', 'service', 'goods'] as const, n),
    stock: between(1, 500, n),
    redeemed: between(0, 300, n),
    endsAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 200, n)),
  };
}
