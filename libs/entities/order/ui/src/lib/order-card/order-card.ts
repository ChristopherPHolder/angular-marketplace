import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Order } from '@marketplace/entities/order/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { OrderHighlight } from '../order-highlight/order-highlight';
import { OrderLabel } from '../order-label/order-label';
import { OrderTitlePipe } from '../order-title-pipe';

/** Order for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-order-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    OrderHighlight,
    OrderLabel,
    OrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './order-card.html',
  styleUrl: './order-card.scss',
})
export class OrderCard {
  readonly order = input.required<Order>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
