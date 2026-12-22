import { Component, computed, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Price, priceTitle } from '@marketplace/entities/price/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-price-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe],
  templateUrl: './price-tile.html',
  styleUrl: './price-tile.scss',
})
export class PriceTile {
  readonly price = input.required<Price>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => priceTitle(this.price()));
}
