import type { Money } from '@marketplace/toolkit/money';
import type { Picture } from '@marketplace/core/media/util';
import type { Course } from '@marketplace/entities/course/model';

/**
 * Believable courses, the same every time. Say only what the test is about:
 * `courseMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const courseMother = {
  build: (changes: Partial<Course> = {}): Course => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Course> = {}): readonly Course[] =>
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

function create(n: number): Course {
  return {
    id: `demo:${n + 1}`,
    status: pick(['published', 'draft', 'archived'] as const, n),
    title: numbered(
      ['Good pictures of goods', 'Repairing bicycles', 'Spotting fakes'],
      n,
    ),
    summary: pick(
      [
        'Short lessons with something to try at once.',
        'What people with ten years of practice wish they had known.',
      ],
      n,
    ),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    cover: n % 4 === 3 ? undefined : drawing(n),
    level: pick(['starter', 'advanced', 'everyone'] as const, n),
    price: euros(between(0, 120, n)),
    lessons: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      title: numbered(['Before you start', 'The first try'], n),
      minutes: between(3, 25, n),
    })),
    rating: n % 4 === 3 ? undefined : between(3, 5, n, 1),
    learners: between(0, 800, n),
    publishedAt: n % 4 === 3 ? undefined : daysFromStart(between(-500, 0, n)),
  };
}
