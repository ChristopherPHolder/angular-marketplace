import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  TICKET_STATUSES,
  Ticket,
  ticketOption,
} from '@marketplace/entities/ticket/model';

/** Where it stands, in a word and a color: held for a moment, valid, for resale, inside, went out, cancelled. */
@Component({
  selector: 'entity-ticket-label',
  imports: [Badge, TextPipe],
  templateUrl: './ticket-label.html',
  styleUrl: './ticket-label.scss',
})
export class TicketLabel {
  readonly ticket = input.required<Ticket>();

  protected readonly status = computed(() =>
    ticketOption(TICKET_STATUSES, this.ticket().status),
  );
}
