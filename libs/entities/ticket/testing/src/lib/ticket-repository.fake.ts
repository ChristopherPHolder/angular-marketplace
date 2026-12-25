import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { TicketRepository } from '@marketplace/entities/ticket/data-access';
import {
  Ticket,
  TicketDraft,
  TICKET_KIND,
} from '@marketplace/entities/ticket/model';
import { ticketMother } from './ticket.mother';

/** Keeps tickets in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class TicketRepositoryFake extends KindRepositoryFake<
  Ticket,
  TicketDraft
> {
  readonly kind = TICKET_KIND;
  protected readonly mother = ticketMother;
}

export function provideTicketRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    TicketRepositoryFake,
    { provide: TicketRepository, useExisting: TicketRepositoryFake },
  ]);
}
