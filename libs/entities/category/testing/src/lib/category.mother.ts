import type { Picture } from '@marketplace/core/media/util';
import type { Category } from '@marketplace/entities/category/model';

/**
 * Believable categories, the same every time. Say only what the test is about:
 * `categoryMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const categoryMother = {
  build: (changes: Partial<Category> = {}): Category => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Category> = {}): readonly Category[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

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

function create(n: number): Category {
  return {
    id: `demo:${n + 1}`,
    status: pick(['visible', 'hidden'] as const, n),
    name: numbered(['New in', 'Nearly new', 'Under repair', 'Rare finds'], n),
    path: pick(['new-in', 'nearly-new', 'rare-finds'], n),
    parentId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    parentName:
      n % 4 === 3
        ? undefined
        : pick(['New in', 'Nearly new', 'Under repair', 'Rare finds'], n),
    marketId: `demo:${(n % 7) + 1}`,
    marketName: pick(['Alder Homes', 'Second Orbit', 'Harbour Goods'], n),
    description:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Checked, cleaned and ready to go.',
              'Hard to find anywhere else.',
            ],
            n,
          ),
    picture: n % 4 === 3 ? undefined : drawing(n),
    types: someOf(['item'], n),
    position: between(1, 60, n),
    listings: between(0, 400, n),
    featured: n % 3 === 0,
  };
}
