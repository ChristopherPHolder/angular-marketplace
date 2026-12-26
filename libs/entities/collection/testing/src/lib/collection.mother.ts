import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Collection } from '@marketplace/entities/collection/model';

/** Believable collections, the same every time. In a list every one is different. */
export const collectionMother = motherOf<Collection>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['published', 'draft', 'archived'] as const, n),
  name: numbered(
    ['Quiet mornings', 'Small spaces', 'First apartment', 'Made to last'],
    n,
  ),
  description:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'Picked by hand, renewed every week.',
            'For people who start from nothing.',
          ],
          n,
        ),
  cover: n % 4 === 3 ? undefined : drawing(n),
  curator: pick(['The editors', 'Ada Field'], n),
  kind: pick(['editorial', 'automatic', 'seasonal'] as const, n),
  listingIds: Array.from({ length: 8 }, (_, index) => `demo:${n + index + 1}`),
  followers: between(3, 5000, n),
  featured: n % 3 === 0,
  updatedAt: daysFromStart(between(-60, 0, n)),
}));
