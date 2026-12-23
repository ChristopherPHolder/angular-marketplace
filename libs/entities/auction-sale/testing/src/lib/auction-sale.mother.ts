import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { AuctionSale } from '@marketplace/entities/auction-sale/model';

/**
 * Believable auctions, the same every time. Say only what the test is about:
 * `auctionSaleMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const auctionSaleMother = {
  build: (changes: Partial<AuctionSale> = {}): AuctionSale => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<AuctionSale> = {},
  ): readonly AuctionSale[] =>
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

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

/** Two shapes, so nothing has to be loaded. */
const drawing = (n: number): Picture => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><path fill="hsl(${(n * 47) % 360} 40% 75%)" d="M0 0h8v6H0z"/><circle cx="4" cy="3" r="${1 + (n % 3) / 2}" fill="hsl(${(n * 47 + 180) % 360} 40% 40%)"/></svg>`,
  )}`,
  alt: `Drawing ${n + 1}`,
  width: 800,
  height: 600,
});

function create(n: number): AuctionSale {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['open', 'planned', 'closed', 'settled', 'cancelled'] as const,
      n,
    ),
    name: numbered(['Spring sale of furniture', 'Old maps and prints'], n),
    about: pick(['Pieces from three houses, all looked at by us.'], n),
    cover: n % 4 === 3 ? undefined : drawing(n),
    kind: pick(['online', 'room', 'both'] as const, n),
    city:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Eastmere',
              'Northfield',
              'Lindenau',
              'Port Alder',
              'Westbrook',
              'Rivermouth',
              'Hollowdale',
              'Saint Orla',
            ],
            n,
          ),
    startsAt: daysFromStart(between(1, 30, n)),
    endsAt: daysFromStart(between(1, 40, n)),
    premium: between(5, 25, n),
    lots: between(0, 200, n),
    total: euros(between(0, 90000, n)),
  };
}
