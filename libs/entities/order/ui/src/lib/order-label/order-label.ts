import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Order, orderTitle } from '@marketplace/entities/order/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-order-label',
  imports: [Icon, MarketLink],
  templateUrl: './order-label.html',
  styleUrl: './order-label.scss',
})
export class OrderLabel {
  readonly order = input.required<Order>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => orderTitle(this.order()));
}
