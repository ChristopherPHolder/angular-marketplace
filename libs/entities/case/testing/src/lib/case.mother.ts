import type { Case } from '@marketplace/entities/case/model';

/**
 * Believable cases, the same every time. Say only what the test is about:
 * `caseMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const caseMother = {
  build: (changes: Partial<Case> = {}): Case => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Case> = {}): readonly Case[] =>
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

function create(n: number): Case {
  return {
    id: `demo:${n + 1}`,
    status: pick(['solved', 'new', 'open', 'waiting', 'closed'] as const, n),
    number: pick(['C-501', 'C-517'], n),
    subject: numbered(
      ['I can’t sign in', 'Where is my refund?', 'How do I change my address?'],
      n,
    ),
    text: pick(
      [
        'I tried it twice and get the same message.',
        'It was announced last week, but nothing arrived.',
      ],
      n,
    ),
    topic: pick(
      ['account', 'order', 'payment', 'listing', 'other'] as const,
      n,
    ),
    priority: pick(['low', 'normal', 'urgent'] as const, n),
    openedById: `demo:${(n % 7) + 1}`,
    openedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    assigneeId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    assigneeName:
      n % 4 === 3
        ? undefined
        : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    conversationId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    conversationName:
      n % 4 === 3
        ? undefined
        : pick(
            [
              'Is it still available?',
              'Picking it up on Friday',
              'A question about the size',
            ],
            n,
          ),
    satisfaction: n % 4 === 3 ? undefined : 5 - (n % 5),
    openedAt: daysFromStart(between(-90, -20, n)),
    updatedAt: daysFromStart(between(-19, 0, n)),
    answerBy: n % 4 === 3 ? undefined : daysFromStart(between(-1, 3, n)),
  };
}
