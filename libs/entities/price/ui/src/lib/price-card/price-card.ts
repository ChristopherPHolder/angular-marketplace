import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  PRICE_PER_OPTIONS,
  Price,
  priceOption,
  priceTitle,
} from '@marketplace/entities/price/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PriceHighlight } from '../price-highlight/price-highlight';

/** Price for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-price-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    PriceHighlight,
    TextPipe,
  ],
  templateUrl: './price-card.html',
  styleUrl: './price-card.scss',
})
export class PriceCard {
  readonly price = input.required<Price>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => priceTitle(this.price()));
  protected readonly perOption = computed(() =>
    priceOption(PRICE_PER_OPTIONS, this.price().per),
  );
}
