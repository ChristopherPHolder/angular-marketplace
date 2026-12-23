import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Lot } from '@marketplace/entities/lot/model';

/**
 * Believable lots, the same every time. Say only what the test is about:
 * `lotMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const lotMother = {
  build: (changes: Partial<Lot> = {}): Lot => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Lot> = {}): readonly Lot[] =>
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

function create(n: number): Lot {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['open', 'draft', 'sold', 'settled', 'unsold', 'withdrawn'] as const,
      n,
    ),
    number: between(1, 200, n),
    title: numbered(['Station clock', 'Six oak chairs', 'Map of the coast'], n),
    description: pick(['It runs. One glass has a small chip.'], n),
    picture: n % 4 === 3 ? undefined : drawing(n),
    saleId: `demo:${(n % 7) + 1}`,
    saleName: pick(['Spring sale of furniture', 'Old maps and prints'], n),
    listingId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    listingName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
            n,
          ),
    estimate: euros(between(50, 4000, n)),
    startingPrice: euros(between(20, 2000, n)),
    reserve: n % 4 === 3 ? undefined : euros(between(20, 3000, n)),
    highest: n % 4 === 3 ? undefined : euros(between(20, 5000, n)),
    bids: between(0, 40, n),
    closesAt: daysFromStart(between(1, 30, n)),
  };
}
