import {
  between,
  daysFromStart,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Payout } from '@marketplace/entities/payout/model';

/** Believable payouts, the same every time. In a list every one is different. */
export const payoutMother = motherOf<Payout>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    ['paid', 'scheduled', 'held', 'sent', 'failed', 'cancelled'] as const,
    n,
  ),
  reference: numbered(['U-2201', 'U-2260'], n),
  sellerId: `demo:${(n % 7) + 1}`,
  sellerName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
  gross: euros(between(100, 5000, n)),
  fees: euros(between(4, 300, n)),
  amount: euros(between(90, 4700, n)),
  orders: between(1, 90, n),
  accountText: pick(['Account ending in 204', 'Account ending in 771'], n),
  speed: pick(['standard', 'instant'] as const, n),
  from: daysFromStart(between(-60, -31, n)),
  to: daysFromStart(between(-30, -8, n)),
  createdAt: daysFromStart(between(-7, -3, n)),
  arrivesAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 4, n)),
}));
