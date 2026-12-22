import { Component, computed, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Order, orderTitle } from '@marketplace/entities/order/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-order-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe],
  templateUrl: './order-tile.html',
  styleUrl: './order-tile.scss',
})
export class OrderTile {
  readonly order = input.required<Order>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => orderTitle(this.order()));
}
