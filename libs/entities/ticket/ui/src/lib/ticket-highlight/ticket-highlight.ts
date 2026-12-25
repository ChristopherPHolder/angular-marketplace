import { Component, input } from '@angular/core';

import { Ticket } from '@marketplace/entities/ticket/model';

/** What people look for in a ticket. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-ticket-highlight',

  templateUrl: './ticket-highlight.html',
})
export class TicketHighlight {
  readonly ticket = input.required<Ticket>();
}
