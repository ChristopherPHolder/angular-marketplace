import type { Ticket } from './ticket';
import { TICKET_CHANNEL_OPTIONS, TICKET_STATUSES } from './ticket-options';
import { flag, moment, money, object, oneOf, text } from './readers';

const read = object<Ticket>(
  {
    id: text,
    status: oneOf(TICKET_STATUSES),
    number: text,
    code: text,
    eventId: text,
    eventName: text,
    placeId: text,
    placeName: text,
    zoneName: text,
    channel: oneOf(TICKET_CHANNEL_OPTIONS),
    price: money,
    bookedAt: moment,
    needsProof: flag,
  },
  {
    buyerId: text,
    buyerName: text,
    holderName: text,
    seasonId: text,
    seasonName: text,
    reservedUntil: moment,
    holdCode: text,
    enteredAt: moment,
    gate: text,
    askingPrice: money,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readTicket(value: unknown): Ticket | undefined {
  return read(value);
}
