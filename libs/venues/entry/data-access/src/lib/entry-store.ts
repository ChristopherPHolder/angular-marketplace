import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Ticket, TicketDraft } from '@marketplace/entities/ticket/model';
import {
  TicketLoader,
  TicketRepository,
} from '@marketplace/entities/ticket/data-access';

/** Letting people in, each ticket once. */
@Service()
export class EntryStore extends KindStore<Ticket, TicketDraft> {
  protected readonly domain = 'venues/entry';
  protected readonly loader = inject(TicketLoader);
  protected readonly repository = inject(TicketRepository);
  protected override readonly hears = ['order.placed'];
}
