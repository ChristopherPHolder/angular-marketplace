import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  PRICE_PER_OPTIONS,
  Price,
  priceOption,
} from '@marketplace/entities/price/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-price-summary',
  imports: [Badge, DatePipe, Icon, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './price-summary.html',
  styleUrl: './price-summary.scss',
})
export class PriceSummary {
  readonly price = input.required<Price>();

  protected readonly perOption = computed(() =>
    priceOption(PRICE_PER_OPTIONS, this.price().per),
  );
}
