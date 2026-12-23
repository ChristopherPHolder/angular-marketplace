import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ORDER_DELIVERY_MODE_OPTIONS,
  Order,
} from '@marketplace/entities/order/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { OrderTitlePipe } from '../order-title-pipe';

/** Orders in the order of ordered, month by month. */
@Component({
  selector: 'entity-order-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    OrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './order-timeline.html',
  styleUrl: './order-timeline.scss',
})
export class OrderTimeline {
  readonly orders = input.required<readonly Order[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.orders()
      .filter((one) => one.placedAt)
      .sort((a, b) => (a.placedAt ?? '').localeCompare(b.placedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Order[]>();
    for (const one of dated) {
      const month = (one.placedAt ?? '').slice(0, 7);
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
  protected readonly ORDER_DELIVERY_MODE_OPTIONS = ORDER_DELIVERY_MODE_OPTIONS;
}
