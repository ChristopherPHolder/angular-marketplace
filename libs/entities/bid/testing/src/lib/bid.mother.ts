import {
  between,
  daysFromStart,
  euros,
  motherOf,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Bid } from '@marketplace/entities/bid/model';

/** Believable bids, the same every time. In a list every one is different. */
export const bidMother = motherOf<Bid>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['leading', 'outbid', 'won', 'lost', 'withdrawn'] as const, n),
  listingId: `demo:${(n % 7) + 1}`,
  listingName: pick(
    ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
    n,
  ),
  bidderId: `demo:${(n % 7) + 1}`,
  bidderName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  amount: euros(between(20, 900, n)),
  maximum: n % 4 === 3 ? undefined : euros(between(900, 1200, n)),
  automatic: n % 3 === 0,
  position: between(1, 9, n),
  placedAt: daysFromStart(between(-6, 0, n)),
  endsAt: daysFromStart(between(1, 6, n)),
}));
