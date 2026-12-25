import { KindViews } from '@marketplace/core/kinds/util';
import { Ticket, TICKET_KIND } from '@marketplace/entities/ticket/model';
import { TicketHighlight } from './ticket-highlight/ticket-highlight';

/** What only tickets have, for the views and pages that all kinds share. */
export const TICKET_VIEWS: KindViews<Ticket> = {
  kind: TICKET_KIND,
  highlight: TicketHighlight,
};
