import {
  between,
  daysFromStart,
  motherOf,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Comment } from '@marketplace/entities/comment/model';

/** Believable comments, the same every time. In a list every one is different. */
export const commentMother = motherOf<Comment>((n) => ({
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
}));
