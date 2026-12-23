import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { PriceList } from '@marketplace/entities/price-list/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PriceListHighlight } from '../price-list-highlight/price-list-highlight';
import { PriceListLabel } from '../price-list-label/price-list-label';
import { PriceListTitlePipe } from '../price-list-title-pipe';

/** Price list for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-price-list-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    PriceListHighlight,
    PriceListLabel,
    PriceListTitlePipe,
    TextPipe,
  ],
  templateUrl: './price-list-card.html',
  styleUrl: './price-list-card.scss',
})
export class PriceListCard {
  readonly priceList = input.required<PriceList>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
