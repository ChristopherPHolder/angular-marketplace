import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { Conversation } from '@marketplace/entities/conversation/model';

/** Believable conversations, the same every time. In a list every one is different. */
export const conversationMother = motherOf<Conversation>((n) => ({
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
}));
