import { Component, computed, input } from '@angular/core';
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

import { OrderTitlePipe } from '../order-title-pipe';

/** All orders as one table for paper, with sums below. */
@Component({
  selector: 'entity-order-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, OrderTitlePipe, TextPipe],
  templateUrl: './order-list-sheet.html',
  styleUrl: './order-list-sheet.scss',
})
export class OrderListSheet {
  readonly orders = input.required<readonly Order[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.orders();
    return {
      subtotal: all.reduce(
        (total, one) => total + (one.subtotal?.amount ?? 0),
        0,
      ),
      delivery: all.reduce(
        (total, one) => total + (one.delivery?.amount ?? 0),
        0,
      ),
      tax: all.reduce((total, one) => total + (one.tax?.amount ?? 0), 0),
      total: all.reduce((total, one) => total + (one.total?.amount ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.orders().find((one) => one.subtotal)?.subtotal?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ORDER_DELIVERY_MODE_OPTIONS = ORDER_DELIVERY_MODE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
