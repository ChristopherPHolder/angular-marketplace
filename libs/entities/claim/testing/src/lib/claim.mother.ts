import {
  between,
  daysFromStart,
  drawing,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Claim } from '@marketplace/entities/claim/model';

/** Believable claims, the same every time. In a list every one is different. */
export const claimMother = motherOf<Claim>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    [
      'decided',
      'open',
      'waiting-for-seller',
      'waiting-for-buyer',
      'escalated',
      'withdrawn',
    ] as const,
    n,
  ),
  subject: numbered(
    [
      'It never arrived',
      'Not as described',
      'Damaged on the way',
      'A part is missing',
    ],
    n,
  ),
  description: pick(
    [
      'The parcel was open and one part was gone.',
      'Tracking has said the same for two weeks.',
      'The color is different from the pictures.',
    ],
    n,
  ),
  reason: pick(
    [
      'not-arrived',
      'not-as-described',
      'damaged',
      'changed-mind',
      'unknown-payment',
    ] as const,
    n,
  ),
  wish: pick(['refund', 'partial-refund', 'replacement', 'repair'] as const, n),
  orderId: `demo:${(n % 7) + 1}`,
  orderName: pick(['A-10234', 'A-10587', 'A-11002'], n),
  openedById: `demo:${(n % 7) + 1}`,
  openedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  amount: euros(between(10, 600, n)),
  evidence: Array.from({ length: 2 }, (_, index) => drawing(n + index)),
  decision:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'The buyer gets the money back.',
            'The seller sends the missing part.',
          ],
          n,
        ),
  openedAt: daysFromStart(between(-90, 0, n)),
  answerBy: daysFromStart(between(-2, 6, n)),
}));
