import type { FormAnswer } from '@marketplace/entities/form-answer/model';

/**
 * Believable answers, the same every time. Say only what the test is about:
 * `formAnswerMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const formAnswerMother = {
  build: (changes: Partial<FormAnswer> = {}): FormAnswer => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<FormAnswer> = {},
  ): readonly FormAnswer[] =>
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

function create(n: number): FormAnswer {
  return {
    id: `demo:${n + 1}`,
    status: pick(['done', 'new', 'read', 'spam'] as const, n),
    formId: `demo:${(n % 7) + 1}`,
    formName: pick(['Ask for a visit', 'How was your order?', 'Recipe'], n),
    from: numbered(['Ada Field', 'Somebody'], n),
    personId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    personName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    values: {
      how: n % 11,
      why: pick(['Quick and friendly', 'The parcel was late'], n),
    },
    place: pick(['page', 'email', 'store'] as const, n),
    seconds: between(20, 400, n),
    note: n % 4 === 3 ? undefined : pick(['Called back, all good.'], n),
    sentAt: daysFromStart(between(-90, 0, n)),
  };
}
