import {
  between,
  daysFromStart,
  euros,
  motherOf,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Offer } from '@marketplace/entities/offer/model';

/** Believable offers, the same every time. In a list every one is different. */
export const offerMother = motherOf<Offer>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    [
      'accepted',
      'open',
      'countered',
      'paid',
      'declined',
      'withdrawn',
      'expired',
    ] as const,
    n,
  ),
  listingId: `demo:${(n % 7) + 1}`,
  listingName: pick(
    ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
    n,
  ),
  buyerId: `demo:${(n % 7) + 1}`,
  buyerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  sellerId: `demo:${(n % 7) + 1}`,
  sellerName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
  amount: euros(between(15, 800, n)),
  askingPrice: euros(between(20, 900, n)),
  counterAmount: n % 4 === 3 ? undefined : euros(between(18, 850, n)),
  message:
    n % 4 === 3
      ? undefined
      : pick(
          ['I can pick it up tomorrow.', 'Would you take a little less?'],
          n,
        ),
  madeAt: daysFromStart(between(-30, 0, n)),
  expiresAt: daysFromStart(between(1, 5, n)),
}));
