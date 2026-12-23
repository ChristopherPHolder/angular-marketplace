import type { Money } from '@marketplace/toolkit/money';
import type { Ticket } from './ticket';
import type { TicketStatus } from './ticket-options';

/** What to call one, in a list or a page title. */
export function ticketTitle(ticket: Ticket): string {
  return ticket.number;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<TicketStatus, readonly TicketStatus[]>> = {
  reserved: ['valid', 'cancelled'],
  valid: ['inside', 'offered', 'cancelled'],
  offered: ['valid', 'cancelled'],
  inside: ['outside'],
  outside: ['inside'],
  cancelled: [],
};

const OPEN: readonly TicketStatus[] = ['reserved', 'valid', 'offered'];

export function nextTicketStatuses({
  status,
}: Pick<Ticket, 'status'>): readonly TicketStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canTicketBecome(
  { status }: Pick<Ticket, 'status'>,
  next: TicketStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isTicketOpen({ status }: Pick<Ticket, 'status'>): boolean {
  return OPEN.includes(status);
}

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
