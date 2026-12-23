import type { Picture } from '@marketplace/core/media/util';
import type { Training } from '@marketplace/entities/training/model';

/**
 * Believable trainings, the same every time. Say only what the test is about:
 * `trainingMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const trainingMother = {
  build: (changes: Partial<Training> = {}): Training => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Training> = {}): readonly Training[] =>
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

function create(n: number): Training {
  return {
    id: `demo:${n + 1}`,
    status: pick(['passed', 'open', 'booked'] as const, n),
    title: numbered(['Fire safety', 'First aid', 'At the till'], n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    topic: pick(['safety', 'sales', 'driving', 'law'] as const, n),
    trainer:
      n % 4 === 3 ? undefined : pick(['Ada Field', 'Harbour Academy'], n),
    picture: n % 4 === 3 ? undefined : drawing(n),
    hours: between(1, 16, n),
    required: n % 3 === 0,
    dueAt: daysFromStart(between(-30, 90, n)),
    passedAt: n % 4 === 3 ? undefined : daysFromStart(between(-300, 0, n)),
    validMonths: between(6, 36, n),
  };
}
