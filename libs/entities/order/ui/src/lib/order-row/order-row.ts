import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  ORDER_STATUSES,
  Order,
  orderOption,
  orderTitle,
} from '@marketplace/entities/order/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-order-row',
  imports: [Badge, CardLink, DatePipe, Icon, MarketLink, MoneyPipe, TextPipe],
  templateUrl: './order-row.html',
  styleUrl: './order-row.scss',
})
export class OrderRow {
  readonly order = input.required<Order>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => orderTitle(this.order()));
  protected readonly status = computed(() =>
    orderOption(ORDER_STATUSES, this.order().status),
  );
}
