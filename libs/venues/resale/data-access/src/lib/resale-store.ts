import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Ticket, TicketDraft } from '@marketplace/entities/ticket/model';
import {
  TicketLoader,
  TicketRepository,
} from '@marketplace/entities/ticket/data-access';

/** Tickets from one visitor to the next, at a fair price. */
@Service()
export class ResaleStore extends KindStore<Ticket, TicketDraft> {
  protected readonly domain = 'venues/resale';
  protected readonly loader = inject(TicketLoader);
  protected readonly repository = inject(TicketRepository);
}
