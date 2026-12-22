import type { Conversation } from '@marketplace/entities/conversation/model';

/**
 * Believable conversations, the same every time. Say only what the test is about:
 * `conversationMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const conversationMother = {
  build: (changes: Partial<Conversation> = {}): Conversation => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<Conversation> = {},
  ): readonly Conversation[] =>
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

function create(n: number): Conversation {
  return {
    id: `demo:${n + 1}`,
    status: pick(['open', 'archived', 'blocked'] as const, n),
    subject: numbered(
      [
        'Is it still available?',
        'Picking it up on Friday',
        'A question about the size',
      ],
      n,
    ),
    startedById: `demo:${(n % 7) + 1}`,
    startedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    withId: `demo:${(n % 7) + 1}`,
    withName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    listingId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    listingName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
            n,
          ),
    kind: pick(['private', 'support', 'forum', 'assistant'] as const, n),
    messages: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      id: pick(['1', '2', '3'], n),
      authorId: `demo:${(n % 7) + 1}`,
      authorName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
      text: pick(
        [
          'Hello! Is it still available?',
          'Yes, it is. Would you like to see it?',
          'Friday after five would be perfect.',
          'Great, see you then.',
        ],
        n,
      ),
      sentAt: daysFromStart(between(-20, 0, n)),
    })),
    unread: between(0, 5, n),
    lastMessageAt: daysFromStart(between(-20, 0, n)),
  };
}
