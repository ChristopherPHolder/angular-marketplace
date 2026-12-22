import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  ORDER_STATUSES,
  Order,
  orderOption,
  orderTitle,
} from '@marketplace/entities/order/model';

import { OrderHighlight } from '../order-highlight/order-highlight';

/** The top of a page about one order. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-order-header',
  imports: [Badge, DatePipe, Icon, MoneyPipe, OrderHighlight, TextPipe],
  templateUrl: './order-header.html',
  styleUrl: './order-header.scss',
})
export class OrderHeader {
  readonly order = input.required<Order>();

  protected readonly title = computed(() => orderTitle(this.order()));
  protected readonly status = computed(() =>
    orderOption(ORDER_STATUSES, this.order().status),
  );
}
