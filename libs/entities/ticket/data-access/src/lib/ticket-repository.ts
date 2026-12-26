import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Ticket,
  TicketDraft,
  TICKET_KIND,
} from '@marketplace/entities/ticket/model';

/** The tickets of the current market, from our own backend. */
@Service()
export class TicketRepository extends KindRepository<Ticket, TicketDraft> {
  readonly kind = TICKET_KIND;
}
