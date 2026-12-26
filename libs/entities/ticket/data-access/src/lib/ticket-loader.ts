import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Ticket } from '@marketplace/entities/ticket/model';
import { TicketRepository } from './ticket-repository';

/** Loads tickets for a page, and follows what is asked for. */
@Service()
export class TicketLoader extends KindLoader<Ticket> {
  protected readonly repository = inject(TicketRepository);
}
