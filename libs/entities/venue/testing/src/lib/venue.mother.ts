import {
  between,
  daysFromStart,
  drawing,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';

import type { Venue } from '@marketplace/entities/venue/model';

/** Believable halls, the same every time. In a list every one is different. */
export const venueMother = motherOf<Venue>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['open', 'draft', 'closed'] as const, n),
  name: numbered(['Tidewater Hall', 'Old Mint Theatre', 'Westbrook Dome'], n),
  kind: pick(
    [
      'theatre',
      'concert-hall',
      'arena',
      'conference-center',
      'open-air',
    ] as const,
    n,
  ),
  city: pick(['Eastmere', 'Northfield', 'Westbrook'], n),
  addressId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  addressName:
    n % 4 === 3
      ? undefined
      : pick(
          [
            '12 Harbour Street',
            '4 Mill Lane',
            '88 Orchard Road',
            '31 Station Square',
          ],
          n,
        ),
  picture: n % 4 === 3 ? undefined : drawing(n),
  description:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'Every seat has a view of the stage.',
            'A former mint with a glass roof.',
          ],
          n,
        ),
  plan: {
    width: 12,
    depth: 10,
    parts: [
      {
        id: 'A',
        name: 'Stalls',
        kind: 'rows',
        at: { x: 6, y: 5 },
        rows: [
          { name: '1', seats: 6 },
          { name: '2', seats: 8 },
        ],
      },
      {
        id: 'S',
        name: 'Standing',
        kind: 'standing',
        at: { x: 6, y: 9 },
        outline: [
          { x: -4, y: -1 },
          { x: 4, y: -1 },
          { x: 4, y: 1 },
          { x: -4, y: 1 },
        ],
        capacity: 40,
      },
    ],
    landmarks: [
      {
        id: 'stage',
        kind: 'stage',
        at: { x: 6, y: 2 },
        outline: [
          { x: -3, y: -1 },
          { x: 3, y: -1 },
          { x: 3, y: 1 },
          { x: -3, y: 1 },
        ],
      },
    ],
  },
  rooms: someOf(['Main hall', 'Studio', 'Foyer'], n),
  access: someOf(
    ['Step-free entrance', 'Hearing loop', 'Lift to every floor'],
    n,
  ),
  capacity: between(60, 900, n),
  updatedAt: daysFromStart(between(-200, 0, n)),
}));
