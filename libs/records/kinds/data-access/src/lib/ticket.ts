import {
  TicketLoader,
  TicketRepository,
} from '@marketplace/entities/ticket/data-access';
import {
  TICKET_CHANNEL_OPTIONS,
  TICKET_PAID_WITH_OPTIONS,
  TICKET_STATUSES,
  Ticket,
  ticketTitle,
} from '@marketplace/entities/ticket/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load tickets, and what is worth knowing about each. */
export const ticketData = recordData<Ticket>({
  loader: TicketLoader,
  repository: TicketRepository,
  label: 'Ticket',
  failed: 'We couldn’t load the tickets',
  titleOf: ticketTitle,
  sort: '-bookedAt',
  statuses: TICKET_STATUSES,
  choices: {
    status: TICKET_STATUSES,
    channel: TICKET_CHANNEL_OPTIONS,
    paidWith: TICKET_PAID_WITH_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'price', label: 'Price', kind: 'money' },
    { name: 'channel', label: 'Sold', kind: 'choice' },
  ],
});
