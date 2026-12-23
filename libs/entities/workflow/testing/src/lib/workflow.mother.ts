import type { Workflow } from '@marketplace/entities/workflow/model';

/**
 * Believable workflows, the same every time. Say only what the test is about:
 * `workflowMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const workflowMother = {
  build: (changes: Partial<Workflow> = {}): Workflow => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Workflow> = {}): readonly Workflow[] =>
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

function create(n: number): Workflow {
  return {
    id: `demo:${n + 1}`,
    status: pick(['on', 'draft', 'paused', 'archived'] as const, n),
    name: numbered(
      [
        'Check large orders',
        'Reorder what runs low',
        'Thank a new customer',
        'Close the week',
      ],
      n,
    ),
    kind: pick(
      ['flow', 'approval', 'table', 'data-flow', 'assistant'] as const,
      n,
    ),
    purpose:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Somebody looks at every order above a limit.',
              'Nobody has to watch the shelves.',
            ],
            n,
          ),
    team: pick(
      ['orders', 'stock', 'customers', 'money', 'content'] as const,
      n,
    ),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    trigger:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'order.placed',
              'stock.low',
              'claim.opened',
              'schedule',
              'by-hand',
            ],
            n,
          ),
    definition: { steps: [], links: [] },
    limitPerHour: between(10, 200, n),
    minutesSaved: between(1, 30, n),
    version: between(1, 6, n),
    versions: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      number: between(1, 6, n),
      note: pick(
        ['The first one', 'A higher limit', 'Asks the manager, too'],
        n,
      ),
      publishedById: `demo:${(n % 7) + 1}`,
      publishedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
      publishedAt: daysFromStart(between(-200, 0, n)),
      definition: { steps: [], links: [] },
    })),
    runs: between(0, 900, n),
    successRate: between(70, 100, n),
    lastRunAt: n % 4 === 3 ? undefined : daysFromStart(between(-9, 0, n)),
    updatedAt: daysFromStart(between(-90, 0, n)),
  };
}
