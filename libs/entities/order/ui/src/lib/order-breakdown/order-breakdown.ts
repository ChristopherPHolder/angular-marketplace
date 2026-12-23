import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ORDER_DELIVERY_MODE_OPTIONS,
  ORDER_STATUSES,
  Order,
} from '@marketplace/entities/order/model';

/** How many orders there are of each kind and what they add up to. */
@Component({
  selector: 'entity-order-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './order-breakdown.html',
  styleUrl: './order-breakdown.scss',
})
export class OrderBreakdown {
  readonly orders = input.required<readonly Order[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'deliveryMode'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? ORDER_STATUSES : ORDER_DELIVERY_MODE_OPTIONS;
    const all = this.orders();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.subtotal?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.orders().find((one) => one.subtotal)?.subtotal?.currency ?? 'EUR',
  );
}
