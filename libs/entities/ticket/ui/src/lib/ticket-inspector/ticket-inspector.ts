import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Ticket } from '@marketplace/entities/ticket/model';

import { TicketDetailPanel } from '../ticket-detail-panel/ticket-detail-panel';
import { TicketPrintSheet } from '../ticket-print-sheet/ticket-print-sheet';
import { TicketQuickEdit } from '../ticket-quick-edit/ticket-quick-edit';
import { TicketActivity } from '../ticket-activity/ticket-activity';
import { TicketFlow } from '../ticket-flow/ticket-flow';

/** More ways to look at one ticket. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-ticket-inspector',
  imports: [
    TextPipe,
    TicketActivity,
    TicketDetailPanel,
    TicketFlow,
    TicketPrintSheet,
    TicketQuickEdit,
  ],
  templateUrl: './ticket-inspector.html',
  styleUrl: './ticket-inspector.scss',
})
export class TicketInspector {
  readonly ticket = input.required<Ticket>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Ticket>>();

  protected readonly way = signal('');
}
