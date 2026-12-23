import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ORDER_DELIVERY_MODE_OPTIONS,
  Order,
} from '@marketplace/entities/order/model';

import { OrderLabel } from '../order-label/order-label';
import { OrderTitlePipe } from '../order-title-pipe';

/** One order on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-order-print-sheet',
  imports: [DatePipe, MoneyPipe, OrderLabel, OrderTitlePipe, TextPipe],
  templateUrl: './order-print-sheet.html',
  styleUrl: './order-print-sheet.scss',
})
export class OrderPrintSheet {
  readonly order = input.required<Order>();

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
