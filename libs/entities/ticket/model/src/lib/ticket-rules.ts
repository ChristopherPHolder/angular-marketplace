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
