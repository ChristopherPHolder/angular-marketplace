import {
  between,
  daysFromStart,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Promotion } from '@marketplace/entities/promotion/model';

/** Believable promotions, the same every time. In a list every one is different. */
export const promotionMother = motherOf<Promotion>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['active', 'draft', 'planned', 'paused', 'ended'] as const, n),
  name: numbered(
    [
      'Welcome present',
      'Spring clearance',
      'Free delivery week',
      'For regulars',
    ],
    n,
  ),
  sellerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  sellerName:
    n % 4 === 3
      ? undefined
      : pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
  code: n % 4 === 3 ? undefined : pick(['WELCOME10', 'SPRING', 'FREESHIP'], n),
  kind: pick(
    ['percentage', 'amount', 'free-delivery', 'bundle', 'reward'] as const,
    n,
  ),
  percentage: n % 4 === 3 ? undefined : between(5, 50, n),
  amount: n % 4 === 3 ? undefined : euros(between(5, 40, n)),
  minimum: n % 4 === 3 ? undefined : euros(between(20, 100, n)),
  terms:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'Once per person. Not together with other codes.',
            'While there are some left.',
          ],
          n,
        ),
  used: between(0, 400, n),
  limit: n % 4 === 3 ? undefined : between(400, 1000, n),
  startsAt: daysFromStart(between(-60, 10, n)),
  endsAt: daysFromStart(between(11, 60, n)),
}));
