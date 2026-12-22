import { Component, input } from '@angular/core';

import { Ticket } from '@marketplace/entities/ticket/model';

/** What people look for in a ticket. Every larger view has it in it. */
@Component({
  selector: 'entity-ticket-highlight',

  templateUrl: './ticket-highlight.html',
  styleUrl: './ticket-highlight.scss',
})
export class TicketHighlight {
  readonly ticket = input.required<Ticket>();
}
