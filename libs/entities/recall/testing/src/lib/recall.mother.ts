import type { Recall } from '@marketplace/entities/recall/model';

/**
 * Believable recalls, the same every time. Say only what the test is about:
 * `recallMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const recallMother = {
  build: (changes: Partial<Recall> = {}): Recall => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Recall> = {}): readonly Recall[] =>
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

function create(n: number): Recall {
  return {
    id: `demo:${n + 1}`,
    status: pick(['done', 'draft', 'open', 'cancelled'] as const, n),
    title: numbered(['Loose handle on a pan', 'Cable can overheat'], n),
    number: pick(['R-401', 'R-402'], n),
    itemId: `demo:${(n % 7) + 1}`,
    itemName: pick(
      ['Comet 3', 'Orrin workbench', 'Fennel field kit', 'Harbour lamp'],
      n,
    ),
    risk: pick(['low', 'serious', 'dangerous'] as const, n),
    reason: pick(['A screw can come loose.', 'The plug can get hot.'], n),
    instructions:
      n % 4 === 3 ? undefined : pick(['Stop using it and bring it back.'], n),
    remedy: pick(['refund', 'replace', 'repair'] as const, n),
    batches: someOf(['B-26-04', 'B-26-07'], n),
    sold: n % 4 === 3 ? undefined : between(10, 400, n),
    returned: between(0, 10, n),
    ownerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    ownerName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    startedAt: n % 4 === 3 ? undefined : daysFromStart(between(-200, 0, n)),
  };
}
