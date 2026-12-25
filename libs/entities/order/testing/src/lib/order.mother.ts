import {
  between,
  daysFromStart,
  drawing,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Order } from '@marketplace/entities/order/model';

/** Believable orders, the same every time. In a list every one is different. */
export const orderMother = motherOf<Order>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    [
      'delivered',
      'placed',
      'paid',
      'preparing',
      'ready',
      'shipped',
      'returned',
      'cancelled',
    ] as const,
    n,
  ),
  number: numbered(['A-10234', 'A-10587', 'A-11002'], n),
  buyerId: `demo:${(n % 7) + 1}`,
  buyerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  sellerId: `demo:${(n % 7) + 1}`,
  sellerName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
  lines: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    listingId: `demo:${(n % 7) + 1}`,
    listingName: pick(
      ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
      n,
    ),
    quantity: between(1, 3, n),
    price: euros(between(10, 400, n)),
    picture: n % 4 === 3 ? undefined : drawing(n),
  })),
  subtotal: euros(between(20, 900, n)),
  delivery: euros(between(0, 20, n)),
  tax: euros(between(4, 180, n)),
  total: euros(between(24, 920, n)),
  addressId: `demo:${(n % 7) + 1}`,
  addressName: pick(
    [
      '12 Harbour Street',
      '4 Mill Lane',
      '88 Orchard Road',
      '31 Station Square',
    ],
    n,
  ),
  deliveryMode: pick(['parcel', 'freight', 'pickup', 'digital'] as const, n),
  note: n % 4 === 3 ? undefined : pick(['Please pack it as a present.'], n),
  placedAt: daysFromStart(between(-300, 0, n)),
  expectedAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 9, n)),
}));
