import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ORDER_DELIVERY_MODE_OPTIONS,
  Order,
  orderOption,
} from '@marketplace/entities/order/model';

import { OrderLabel } from '../order-label/order-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-order-summary',
  imports: [Badge, DatePipe, MoneyPipe, NumberPipe, OrderLabel, TextPipe],
  templateUrl: './order-summary.html',
  styleUrl: './order-summary.scss',
})
export class OrderSummary {
  readonly order = input.required<Order>();

  protected readonly deliveryModeOption = computed(() =>
    orderOption(ORDER_DELIVERY_MODE_OPTIONS, this.order().deliveryMode),
  );
}
