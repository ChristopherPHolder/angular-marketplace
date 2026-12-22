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
  ORDER_STATUSES,
  Order,
  orderOption,
} from '@marketplace/entities/order/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-order-summary',
  imports: [Badge, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './order-summary.html',
  styleUrl: './order-summary.scss',
})
export class OrderSummary {
  readonly order = input.required<Order>();

  protected readonly status = computed(() =>
    orderOption(ORDER_STATUSES, this.order().status),
  );
  protected readonly deliveryModeOption = computed(() =>
    orderOption(ORDER_DELIVERY_MODE_OPTIONS, this.order().deliveryMode),
  );
}
