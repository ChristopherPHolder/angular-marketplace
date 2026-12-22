import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Order } from '@marketplace/entities/order/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { OrderLabel } from '../order-label/order-label';
import { OrderTitlePipe } from '../order-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-order-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    OrderLabel,
    OrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './order-row.html',
  styleUrl: './order-row.scss',
})
export class OrderRow {
  readonly order = input.required<Order>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
