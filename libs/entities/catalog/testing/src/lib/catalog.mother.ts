import type { Catalog } from '@marketplace/entities/catalog/model';

/**
 * Believable catalogs, the same every time. Say only what the test is about:
 * `catalogMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const catalogMother = {
  build: (changes: Partial<Catalog> = {}): Catalog => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Catalog> = {}): readonly Catalog[] =>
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

function create(n: number): Catalog {
  return {
    id: `demo:${n + 1}`,
    status: pick(['published', 'draft', 'archived'] as const, n),
    name: numbered(['Spring collection', 'Office basics', 'Spare parts'], n),
    summary:
      n % 4 === 3
        ? undefined
        : pick(['Picked for schools.', 'What sells all year.'], n),
    companyId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    companyName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Brookhaven Clinics', 'Calder Schools', 'Anchor & Drift Hotels'],
            n,
          ),
    listingIds: Array.from(
      { length: 3 },
      (_, index) => `demo:${n + index + 1}`,
    ),
    language: pick(['en', 'de', 'es'] as const, n),
    validUntil: n % 4 === 3 ? undefined : daysFromStart(between(1, 300, n)),
    updatedAt: daysFromStart(between(-90, 0, n)),
  };
}
