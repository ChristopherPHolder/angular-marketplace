import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { Segment } from '@marketplace/entities/segment/model';

/** Believable segments, the same every time. In a list every one is different. */
export const segmentMother = motherOf<Segment>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['active', 'draft', 'paused', 'archived'] as const, n),
  name: numbered(['Regulars', 'Gone quiet', 'New in Eastmere'], n),
  description:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'People who hear about new things first.',
            'A small reason to come back.',
          ],
          n,
        ),
  match: pick(['all', 'any'] as const, n),
  conditions: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    fact: pick(['orders', 'spent', 'daysSinceOrder'], n),
    compare: pick(['at-least', 'at-most'], n),
    value: pick(['3', '500', '90'], n),
  })),
  size: between(0, 80, n),
  sizeBefore: n % 4 === 3 ? undefined : between(0, 80, n),
  ownerId: `demo:${(n % 7) + 1}`,
  ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  updatedAt: daysFromStart(between(-90, 0, n)),
}));
