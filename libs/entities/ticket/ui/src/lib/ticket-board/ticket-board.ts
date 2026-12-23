import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TICKET_CHANNEL_OPTIONS,
  TICKET_PAID_WITH_OPTIONS,
  TICKET_STATUSES,
  Ticket,
} from '@marketplace/entities/ticket/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TicketTitlePipe } from '../ticket-title-pipe';

/** Tickets in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-ticket-board',
  imports: [MarketLink, MoneyPipe, NumberPipe, TextPipe, TicketTitlePipe],
  templateUrl: './ticket-board.html',
  styleUrl: './ticket-board.scss',
})
export class TicketBoard {
  readonly tickets = input.required<readonly Ticket[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    TICKET_STATUSES.map((status) => {
      const all = this.tickets().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    }),
  );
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
}
