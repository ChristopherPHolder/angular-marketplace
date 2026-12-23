import type { CourseProgress } from '@marketplace/entities/course-progress/model';

/**
 * Believable progress in courses, the same every time. Say only what the test is about:
 * `courseProgressMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const courseProgressMother = {
  build: (changes: Partial<CourseProgress> = {}): CourseProgress => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<CourseProgress> = {},
  ): readonly CourseProgress[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): CourseProgress {
  return {
    id: `demo:${n + 1}`,
    status: pick(['finished', 'started', 'stopped'] as const, n),
    courseId: `demo:${(n % 7) + 1}`,
    courseName: pick(
      ['Good pictures of goods', 'Repairing bicycles', 'Spotting fakes'],
      n,
    ),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    lessonsDone: between(0, 6, n),
    lessons: between(6, 12, n),
    score: n % 4 === 3 ? undefined : between(40, 100, n),
    minutesSpent: between(0, 300, n),
    startedAt: daysFromStart(between(-200, 0, n)),
    seenAt: daysFromStart(between(-30, 0, n)),
  };
}
