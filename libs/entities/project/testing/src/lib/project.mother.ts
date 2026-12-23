import type { Money } from '@marketplace/toolkit/money';
import type { Project } from '@marketplace/entities/project/model';

/**
 * Believable projects, the same every time. Say only what the test is about:
 * `projectMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const projectMother = {
  build: (changes: Partial<Project> = {}): Project => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Project> = {}): readonly Project[] =>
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

function create(n: number): Project {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['done', 'planned', 'running', 'paused', 'cancelled'] as const,
      n,
    ),
    name: numbered(
      ['New store in Northfield', 'Winter campaign', 'Move the warehouse'],
      n,
    ),
    summary:
      n % 4 === 3
        ? undefined
        : pick(['Open before spring.', 'Without a day of standstill.'], n),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    budget: euros(between(2000, 90000, n)),
    spent: euros(between(0, 90000, n)),
    progress: between(0, 100, n),
    startsAt: daysFromStart(between(-200, 0, n)),
    dueAt: daysFromStart(between(1, 200, n)),
  };
}
