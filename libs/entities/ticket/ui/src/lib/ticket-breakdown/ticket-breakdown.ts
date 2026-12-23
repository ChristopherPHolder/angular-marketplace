import { Component, computed, input, signal } from '@angular/core';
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

/** How many tickets there are of each kind and what they add up to. */
@Component({
  selector: 'entity-ticket-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './ticket-breakdown.html',
  styleUrl: './ticket-breakdown.scss',
})
export class TicketBreakdown {
  readonly tickets = input.required<readonly Ticket[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'channel' | 'paidWith'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? TICKET_STATUSES
        : by === 'channel'
          ? TICKET_CHANNEL_OPTIONS
          : TICKET_PAID_WITH_OPTIONS;
    const all = this.tickets();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.tickets().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}
