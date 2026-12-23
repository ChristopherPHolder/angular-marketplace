import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ORDER_DELIVERY_MODE_OPTIONS,
  Order,
} from '@marketplace/entities/order/model';

import { OrderTitlePipe } from '../order-title-pipe';

/** Everything about one order beside a list, in groups that fold. */
@Component({
  selector: 'entity-order-detail-panel',
  imports: [DatePipe, MoneyPipe, OrderTitlePipe, TextPipe],
  templateUrl: './order-detail-panel.html',
  styleUrl: './order-detail-panel.scss',
})
export class OrderDetailPanel {
  readonly order = input.required<Order>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ORDER_DELIVERY_MODE_OPTIONS = ORDER_DELIVERY_MODE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.order().id);
    this.copied.set(true);
  }
}
