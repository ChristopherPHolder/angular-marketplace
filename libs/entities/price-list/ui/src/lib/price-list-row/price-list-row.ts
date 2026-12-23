import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { PriceList } from '@marketplace/entities/price-list/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PriceListLabel } from '../price-list-label/price-list-label';
import { PriceListTitlePipe } from '../price-list-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-price-list-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    PriceListLabel,
    PriceListTitlePipe,
    TextPipe,
  ],
  templateUrl: './price-list-row.html',
  styleUrl: './price-list-row.scss',
})
export class PriceListRow {
  readonly priceList = input.required<PriceList>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
