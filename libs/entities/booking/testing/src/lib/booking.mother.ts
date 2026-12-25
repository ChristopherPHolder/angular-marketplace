import {
  between,
  daysFromStart,
  euros,
  motherOf,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Booking } from '@marketplace/entities/booking/model';

/** Believable bookings, the same every time. In a list every one is different. */
export const bookingMother = motherOf<Booking>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    [
      'confirmed',
      'requested',
      'completed',
      'declined',
      'cancelled',
      'missed',
    ] as const,
    n,
  ),
  listingId: `demo:${(n % 7) + 1}`,
  listingName: pick(
    ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
    n,
  ),
  guestId: `demo:${(n % 7) + 1}`,
  guestName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  kind: pick(['viewing', 'reservation', 'stay', 'appointment'] as const, n),
  startsAt: daysFromStart(between(-30, 60, n)),
  endsAt: daysFromStart(between(61, 70, n)),
  people: between(1, 6, n),
  total: n % 4 === 3 ? undefined : euros(between(40, 900, n)),
  deposit: n % 4 === 3 ? undefined : euros(between(20, 200, n)),
  place: pick(['At the entrance', 'Reception', 'Video call'], n),
  note:
    n % 4 === 3
      ? undefined
      : pick(['We arrive by train.', 'Two of us are coming.'], n),
  bookedAt: daysFromStart(between(-60, 0, n)),
}));
