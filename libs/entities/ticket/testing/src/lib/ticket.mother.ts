import {
  between,
  daysFromStart,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Ticket } from '@marketplace/entities/ticket/model';

/** Believable tickets, the same every time. In a list every one is different. */
export const ticketMother = motherOf<Ticket>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    ['valid', 'reserved', 'offered', 'inside', 'outside', 'cancelled'] as const,
    n,
  ),
  number: numbered(['T-20001', 'T-20002'], n),
  code: pick(['7KQ2M9XW', '3HF8PZLD'], n),
  eventId: `demo:${(n % 7) + 1}`,
  eventName: pick(['Low Tide', 'The Copper Row', 'A Winter’s Errand'], n),
  placeId: pick(['A/1/1', 'A/1/2', 'A/2/3'], n),
  placeName: pick(['Stalls, row 1, seat 1', 'Stalls, row 2, seat 3'], n),
  zoneName: pick(['Front', 'Back'], n),
  buyerId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  buyerName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  holderName: n % 4 === 3 ? undefined : pick(['Ada Field', 'Milo Brandt'], n),
  channel: pick(['online', 'door', 'guest', 'season'] as const, n),
  seasonId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  seasonName:
    n % 4 === 3
      ? undefined
      : pick(['Friday concerts', 'Half a season', 'Four plays'], n),
  price: euros(between(20, 90, n)),
  bookedAt: daysFromStart(between(-40, 0, n)),
  reservedUntil: n % 4 === 3 ? undefined : daysFromStart(between(0, 1, n)),
  holdCode: n % 4 === 3 ? undefined : pick(['hold-1', 'hold-2'], n),
  enteredAt: n % 4 === 3 ? undefined : daysFromStart(between(-1, 0, n)),
  gate: n % 4 === 3 ? undefined : pick(['North', 'South'], n),
  askingPrice: n % 4 === 3 ? undefined : euros(between(20, 90, n)),
  needsProof: n % 3 === 0,
}));
