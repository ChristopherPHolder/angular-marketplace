import type { Comment } from '@marketplace/entities/comment/model';

/**
 * Believable comments, the same every time. Say only what the test is about:
 * `commentMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const commentMother = {
  build: (changes: Partial<Comment> = {}): Comment => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Comment> = {}): readonly Comment[] =>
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

function create(n: number): Comment {
  return {
    id: `demo:${n + 1}`,
    status: pick(['published', 'hidden'] as const, n),
    text: pick(
      [
        'This saved me an afternoon. Thank you!',
        'I would add one thing: ask for the papers first.',
        'Is there a list of this to print?',
      ],
      n,
    ),
    authorId: `demo:${(n % 7) + 1}`,
    authorName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    guideId: `demo:${(n % 7) + 1}`,
    guideName: pick(
      [
        'What to check before you buy',
        'How to take pictures that sell',
        'Handing over in person',
      ],
      n,
    ),
    writtenAt: daysFromStart(between(-200, 0, n)),
  };
}
