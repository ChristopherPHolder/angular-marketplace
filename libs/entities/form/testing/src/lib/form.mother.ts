import type { Form } from '@marketplace/entities/form/model';

/**
 * Believable forms, the same every time. Say only what the test is about:
 * `formMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const formMother = {
  build: (changes: Partial<Form> = {}): Form => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Form> = {}): readonly Form[] =>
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

function create(n: number): Form {
  return {
    id: `demo:${n + 1}`,
    status: pick(['open', 'draft', 'closed', 'archived'] as const, n),
    name: numbered(['Ask for a visit', 'How was your order?', 'Recipe'], n),
    kind: pick(['form', 'survey', 'poll', 'content-type'] as const, n),
    intro:
      n % 4 === 3
        ? undefined
        : pick(['It takes two minutes.', 'We answer within a day.'], n),
    questions: [
      {
        name: 'how',
        label: pick(['How was it?', 'How did you find us?'], n),
        type: 'scale' as const,
        min: 0,
        max: 10,
      },
      { name: 'why', label: 'Why?', type: 'long-text' as const },
    ],
    button: pick(['Send', 'Send my answers'], n),
    thanks: pick(['Thank you! We read every answer.'], n),
    language: pick(['en', 'de', 'es'], n),
    needsAccount: n % 3 === 0,
    once: n % 3 === 0,
    most: n % 4 === 3 ? undefined : between(100, 5000, n),
    opensAt: n % 4 === 3 ? undefined : daysFromStart(between(-60, 0, n)),
    closesAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 60, n)),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    answers: between(0, 900, n),
    opened: between(0, 2400, n),
    updatedAt: daysFromStart(between(-200, 0, n)),
  };
}
