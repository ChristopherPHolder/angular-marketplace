import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TICKET_CHANNEL_OPTIONS,
  TICKET_PAID_WITH_OPTIONS,
  Ticket,
} from '@marketplace/entities/ticket/model';

import { TicketTitlePipe } from '../ticket-title-pipe';

/** All tickets as one table for paper, with sums below. */
@Component({
  selector: 'entity-ticket-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, TextPipe, TicketTitlePipe],
  templateUrl: './ticket-list-sheet.html',
  styleUrl: './ticket-list-sheet.scss',
})
export class TicketListSheet {
  readonly tickets = input.required<readonly Ticket[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.tickets();
    return {
      price: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      askingPrice: all.reduce(
        (total, one) => total + (one.askingPrice?.amount ?? 0),
        0,
      ),
    };
  });
  protected readonly currency = computed(
    () => this.tickets().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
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
