import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Item } from '@marketplace/entities/item/model';

/**
 * Believable items, the same every time. Say only what the test is about:
 * `itemMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const itemMother = {
  build: (changes: Partial<Item> = {}): Item => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Item> = {}): readonly Item[] =>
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

function create(n: number): Item {
  return {
    id: `demo:${n + 1}`,
    status: pick(['approved', 'draft', 'review', 'retired'] as const, n),
    name: numbered(
      ['Comet 3', 'Orrin workbench', 'Fennel field kit', 'Harbour lamp'],
      n,
    ),
    number: pick(['N-1001', 'N-1002', 'N-1003'], n),
    barcode:
      n % 4 === 3 ? undefined : pick(['2000000010014', '2000000010021'], n),
    kind: pick(['single', 'set', 'part'] as const, n),
    brand:
      n % 4 === 3 ? undefined : pick(['Velmora', 'Tarnwick', 'Quillstone'], n),
    description:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Made to be repaired.',
              'Everything you need for a weekend outside.',
            ],
            n,
          ),
    categoryId: `demo:${(n % 7) + 1}`,
    categoryName: pick(
      ['New in', 'Nearly new', 'Under repair', 'Rare finds'],
      n,
    ),
    pictures: Array.from({ length: 3 }, (_, index) => drawing(n + index)),
    price: euros(between(20, 900, n)),
    weight: n % 4 === 3 ? undefined : between(100, 9000, n),
    missing: someOf(['A description', 'A picture', 'A barcode'], n),
    completeness: between(40, 100, n),
    updatedAt: daysFromStart(between(-90, 0, n)),
  };
}
