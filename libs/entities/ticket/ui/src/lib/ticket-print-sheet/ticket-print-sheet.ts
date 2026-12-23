import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TICKET_CHANNEL_OPTIONS,
  TICKET_PAID_WITH_OPTIONS,
  Ticket,
} from '@marketplace/entities/ticket/model';

import { TicketLabel } from '../ticket-label/ticket-label';
import { TicketTitlePipe } from '../ticket-title-pipe';

/** One ticket on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-ticket-print-sheet',
  imports: [DatePipe, MoneyPipe, TextPipe, TicketLabel, TicketTitlePipe],
  templateUrl: './ticket-print-sheet.html',
  styleUrl: './ticket-print-sheet.scss',
})
export class TicketPrintSheet {
  readonly ticket = input.required<Ticket>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TICKET_CHANNEL_OPTIONS = TICKET_CHANNEL_OPTIONS;
  protected readonly TICKET_PAID_WITH_OPTIONS = TICKET_PAID_WITH_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
