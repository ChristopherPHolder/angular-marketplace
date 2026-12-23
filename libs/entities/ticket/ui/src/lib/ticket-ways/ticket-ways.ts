import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Ticket } from '@marketplace/entities/ticket/model';

import { TicketBoard } from '../ticket-board/ticket-board';
import { TicketMonth } from '../ticket-month/ticket-month';
import { TicketTimeline } from '../ticket-timeline/ticket-timeline';
import { TicketPlaces } from '../ticket-places/ticket-places';
import { TicketComparison } from '../ticket-comparison/ticket-comparison';
import { TicketBreakdown } from '../ticket-breakdown/ticket-breakdown';
import { TicketFigures } from '../ticket-figures/ticket-figures';
import { TicketListSheet } from '../ticket-list-sheet/ticket-list-sheet';
import { TicketBulk } from '../ticket-bulk/ticket-bulk';

/** The tickets of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-ticket-ways',
  imports: [
    TextPipe,
    TicketBoard,
    TicketBreakdown,
    TicketBulk,
    TicketComparison,
    TicketFigures,
    TicketListSheet,
    TicketMonth,
    TicketPlaces,
    TicketTimeline,
  ],
  templateUrl: './ticket-ways.html',
  styleUrl: './ticket-ways.scss',
})
export class TicketWays {
  readonly tickets = input.required<readonly Ticket[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Ticket['status'];
  }>();

  protected readonly way = signal('list');
}
