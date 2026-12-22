import type { Task } from '@marketplace/entities/task/model';

/**
 * Believable tasks, the same every time. Say only what the test is about:
 * `taskMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const taskMother = {
  build: (changes: Partial<Task> = {}): Task => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Task> = {}): readonly Task[] =>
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

function create(n: number): Task {
  return {
    id: `demo:${n + 1}`,
    status: pick(['done', 'open', 'doing', 'waiting', 'cancelled'] as const, n),
    title: numbered(
      [
        'Read the summer page',
        'Set up the stage',
        'Call somebody back',
        'Check the fire exits',
      ],
      n,
    ),
    kind: pick(
      [
        'approve',
        'check',
        'prepare',
        'follow-up',
        'maintenance',
        'other',
      ] as const,
      n,
    ),
    note:
      n % 4 === 3
        ? undefined
        : pick(
            ['This can wait until Friday.', 'Ask before you change anything.'],
            n,
          ),
    priority: pick(['low', 'normal', 'high'] as const, n),
    assigneeId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    assigneeName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    createdById: `demo:${(n % 7) + 1}`,
    createdByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    aboutKind:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'order',
              'listing',
              'item',
              'user',
              'store',
              'venue-event',
            ] as const,
            n,
          ),
    aboutId: n % 4 === 3 ? undefined : pick(['demo:1', 'demo:2'], n),
    aboutName:
      n % 4 === 3
        ? undefined
        : pick(['A-10401', 'Harbour lamp', 'Eastmere'], n),
    steps: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      text: pick(
        ['Read it once', 'Look at the pictures', 'Write down what is missing'],
        n,
      ),
      done: n % 3 === 0,
    })),
    dueAt: daysFromStart(between(-3, 14, n)),
    createdAt: daysFromStart(between(-20, -4, n)),
    finishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-3, 0, n)),
  };
}
