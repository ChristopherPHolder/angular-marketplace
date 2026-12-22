import type { Question } from '@marketplace/entities/question/model';

/**
 * Believable questions, the same every time. Say only what the test is about:
 * `questionMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const questionMother = {
  build: (changes: Partial<Question> = {}): Question => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Question> = {}): readonly Question[] =>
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

function create(n: number): Question {
  return {
    id: `demo:${n + 1}`,
    status: pick(['answered', 'open', 'hidden'] as const, n),
    text: numbered(
      [
        'Can I pick it up on a Sunday?',
        'Is the invoice included?',
        'Does it still have a warranty?',
      ],
      n,
    ),
    askedById: `demo:${(n % 7) + 1}`,
    askedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    listingId: `demo:${(n % 7) + 1}`,
    listingName: pick(
      ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
      n,
    ),
    answer:
      n % 4 === 3
        ? undefined
        : pick(
            ['Yes, just send a message first.', 'It is, and also the manual.'],
            n,
          ),
    answeredById: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    answeredByName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    helpful: between(0, 30, n),
    askedAt: daysFromStart(between(-200, 0, n)),
    answeredAt: n % 4 === 3 ? undefined : daysFromStart(between(-100, 0, n)),
  };
}
