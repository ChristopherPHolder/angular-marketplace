import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Review } from '@marketplace/entities/review/model';

/** Believable reviews, the same every time. In a list every one is different. */
export const reviewMother = motherOf<Review>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['published', 'pending', 'hidden', 'rejected'] as const, n),
  rating: 5 - (n % 5),
  title: numbered(
    ['Exactly as described', 'Better than expected', 'Good, with one catch'],
    n,
  ),
  text: pick(
    [
      'Quick answers, careful packing and no surprises.',
      'A small scratch nobody mentioned, but we found a fair solution.',
      'I would buy here again without thinking twice.',
    ],
    n,
  ),
  authorId: `demo:${(n % 7) + 1}`,
  authorName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  listingId: `demo:${(n % 7) + 1}`,
  listingName: pick(
    ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
    n,
  ),
  sellerId: `demo:${(n % 7) + 1}`,
  sellerName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
  pictures: Array.from({ length: 2 }, (_, index) => drawing(n + index)),
  verified: n % 3 === 0,
  helpful: between(0, 60, n),
  answer:
    n % 4 === 3
      ? undefined
      : pick(
          ['Thank you! Enjoy it.', 'Sorry about that. We sent you a message.'],
          n,
        ),
  writtenAt: daysFromStart(between(-500, 0, n)),
}));
