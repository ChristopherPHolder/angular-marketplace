import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  TICKET_STATUSES,
  Ticket,
  nextTicketStatuses,
} from '@marketplace/entities/ticket/model';

/** Every status one ticket can have, where it is now and what may come next. */
@Component({
  selector: 'entity-ticket-flow',
  imports: [TextPipe],
  templateUrl: './ticket-flow.html',
  styleUrl: './ticket-flow.scss',
})
export class TicketFlow {
  readonly ticket = input.required<Ticket>();

  protected readonly looking = linkedSignal(() => this.ticket().status);
  protected readonly steps = computed(() => {
    const next = nextTicketStatuses(this.ticket());
    return TICKET_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.ticket().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextTicketStatuses({
      ...this.ticket(),
      status: this.looking(),
    });
    return TICKET_STATUSES.filter(({ value }) => next.includes(value));
  });
}
