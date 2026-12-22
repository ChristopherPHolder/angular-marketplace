import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Order } from '@marketplace/entities/order/model';

import { OrderHighlight } from '../order-highlight/order-highlight';
import { OrderLabel } from '../order-label/order-label';
import { OrderTitlePipe } from '../order-title-pipe';

/** The top of a page about one order. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-order-header',
  imports: [
    DatePipe,
    Icon,
    MoneyPipe,
    OrderHighlight,
    OrderLabel,
    OrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './order-header.html',
  styleUrl: './order-header.scss',
})
export class OrderHeader {
  readonly order = input.required<Order>();
}
