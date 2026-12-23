import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TicketTitlePipe } from '../ticket-title-pipe';

/** Tickets in the order of bought, month by month. */
@Component({
  selector: 'entity-ticket-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    TicketTitlePipe,
  ],
  templateUrl: './ticket-timeline.html',
  styleUrl: './ticket-timeline.scss',
})
export class TicketTimeline {
  readonly tickets = input.required<readonly Ticket[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.tickets()
      .filter((one) => one.bookedAt)
      .sort((a, b) => (a.bookedAt ?? '').localeCompare(b.bookedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Ticket[]>();
    for (const one of dated) {
      const month = (one.bookedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TICKET_CHANNEL_OPTIONS = TICKET_CHANNEL_OPTIONS;
  protected readonly TICKET_PAID_WITH_OPTIONS = TICKET_PAID_WITH_OPTIONS;
}
