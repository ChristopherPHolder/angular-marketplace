import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  PRICE_PER_OPTIONS,
  Price,
  priceOption,
  priceTitle,
} from '@marketplace/entities/price/model';

import { PriceHighlight } from '../price-highlight/price-highlight';

/** The top of a page about one price. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-price-header',
  imports: [Badge, DatePipe, Icon, NumberPipe, PriceHighlight, TextPipe],
  templateUrl: './price-header.html',
  styleUrl: './price-header.scss',
})
export class PriceHeader {
  readonly price = input.required<Price>();

  protected readonly title = computed(() => priceTitle(this.price()));
  protected readonly perOption = computed(() =>
    priceOption(PRICE_PER_OPTIONS, this.price().per),
  );
}
