import type { Money } from '@marketplace/toolkit/money';
import type { Ticket } from './ticket';

/** Why somebody can't ask for this much. `limit` is a share of what the ticket cost, in percent. */
export function resaleProblem(
  { price }: Pick<Ticket, 'price'>,
  asking: Money,
  limit: number,
): string | undefined {
  if (asking.currency !== price.currency)
    return 'Ask for it in the currency it was bought in';
  if (asking.amount < 0) return 'A price is less than nothing';
  const most = Math.round(price.amount * limit) / 100;
  return asking.amount > most
    ? 'That is more than the organizer allows'
    : undefined;
}

/** What the door says to a ticket. Only `welcome` and `goodbye` change it. */
export type AdmissionResult =
  | 'welcome'
  | 'goodbye'
  | 'already-inside'
  | 'not-inside'
  | 'other-event'
  | 'for-resale'
  | 'not-paid'
  | 'cancelled'
  | 'unknown';

/**
 * Whether a ticket opens the door. The server asks this, and so does a phone at
 * the door without a connection, so both always say the same.
 */
export function admissionOf(
  ticket: Pick<Ticket, 'status' | 'eventId'> | undefined,
  {
    eventId,
    leaves = false,
  }: { readonly eventId: string; readonly leaves?: boolean },
): AdmissionResult {
  if (!ticket) return 'unknown';
  if (ticket.eventId !== eventId) return 'other-event';
  switch (ticket.status) {
    case 'reserved':
      return 'not-paid';
    case 'cancelled':
      return 'cancelled';
    case 'offered':
      return 'for-resale';
    case 'inside':
      return leaves ? 'goodbye' : 'already-inside';
    default:
      return leaves ? 'not-inside' : 'welcome';
  }
}
