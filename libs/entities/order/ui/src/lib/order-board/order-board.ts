import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ORDER_DELIVERY_MODE_OPTIONS,
  ORDER_STATUSES,
  Order,
} from '@marketplace/entities/order/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { OrderTitlePipe } from '../order-title-pipe';

/** Orders in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-order-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    OrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './order-board.html',
  styleUrl: './order-board.scss',
})
export class OrderBoard {
  readonly orders = input.required<readonly Order[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    ORDER_STATUSES.map((status) => {
      const all = this.orders().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.subtotal?.amount ?? 0), 0),
      };
    }),
  );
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
}
