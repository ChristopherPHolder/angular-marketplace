import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { PriceList } from '@marketplace/entities/price-list/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PriceListTitlePipe } from '../price-list-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-price-list-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, PriceListTitlePipe],
  templateUrl: './price-list-tile.html',
  styleUrl: './price-list-tile.scss',
})
export class PriceListTile {
  readonly priceList = input.required<PriceList>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
