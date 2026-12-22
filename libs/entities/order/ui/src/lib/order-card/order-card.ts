import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  ORDER_STATUSES,
  Order,
  orderOption,
  orderTitle,
} from '@marketplace/entities/order/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { OrderHighlight } from '../order-highlight/order-highlight';

/** Order for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-order-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    OrderHighlight,
    TextPipe,
  ],
  templateUrl: './order-card.html',
  styleUrl: './order-card.scss',
})
export class OrderCard {
  readonly order = input.required<Order>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => orderTitle(this.order()));
  protected readonly status = computed(() =>
    orderOption(ORDER_STATUSES, this.order().status),
  );
}
