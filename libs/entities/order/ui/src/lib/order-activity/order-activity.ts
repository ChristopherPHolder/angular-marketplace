import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Order } from '@marketplace/entities/order/model';

import { OrderTitlePipe } from '../order-title-pipe';

/** What happened to one order and what is still ahead, from its dates. */
@Component({
  selector: 'entity-order-activity',
  imports: [DatePipe, NumberPipe, OrderTitlePipe, TextPipe],
  templateUrl: './order-activity.html',
  styleUrl: './order-activity.scss',
})
export class OrderActivity {
  readonly order = input.required<Order>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Ordered', at: this.order().placedAt },
      { label: 'Arrives', at: this.order().expectedAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
