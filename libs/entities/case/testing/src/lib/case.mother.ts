import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { Case } from '@marketplace/entities/case/model';

/** Believable cases, the same every time. In a list every one is different. */
export const caseMother = motherOf<Case>((n) => ({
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
  topic: pick(['account', 'order', 'payment', 'listing', 'other'] as const, n),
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
}));
