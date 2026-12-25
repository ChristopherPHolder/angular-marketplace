import {
  between,
  daysFromStart,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Shipment } from '@marketplace/entities/shipment/model';

/** Believable deliveries, the same every time. In a list every one is different. */
export const shipmentMother = motherOf<Shipment>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    [
      'delivered',
      'preparing',
      'sent',
      'delayed',
      'out-for-delivery',
      'returned',
      'lost',
      'cancelled',
    ] as const,
    n,
  ),
  trackingNumber: numbered(['TR 4410 220', 'TR 9031 118'], n),
  orderId: `demo:${(n % 7) + 1}`,
  orderName: pick(['A-10234', 'A-10587', 'A-11002'], n),
  carrier: pick(['Swift Parcel', 'Heavy Haul', 'Bike Courier'], n),
  direction: pick(['outbound', 'return'] as const, n),
  fromAddressId: `demo:${(n % 7) + 1}`,
  fromAddressName: pick(
    [
      '12 Harbour Street',
      '4 Mill Lane',
      '88 Orchard Road',
      '31 Station Square',
    ],
    n,
  ),
  toAddressId: `demo:${(n % 7) + 1}`,
  toAddressName: pick(
    [
      '12 Harbour Street',
      '4 Mill Lane',
      '88 Orchard Road',
      '31 Station Square',
    ],
    n,
  ),
  weight: between(1, 40, n),
  parcels: between(1, 4, n),
  cost: n % 4 === 3 ? undefined : euros(between(4, 80, n)),
  events: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    at: daysFromStart(between(-6, 0, n)),
    place: pick(
      [
        'Eastmere',
        'Northfield',
        'Lindenau',
        'Port Alder',
        'Westbrook',
        'Rivermouth',
        'Hollowdale',
        'Saint Orla',
      ],
      n,
    ),
    text: pick(
      ['Picked up', 'Sorted', 'On the delivery vehicle', 'Handed over'],
      n,
    ),
  })),
  sentAt: n % 4 === 3 ? undefined : daysFromStart(between(-60, 0, n)),
  expectedAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 6, n)),
}));
