import { Component, computed, input } from '@angular/core';
import { choiceIn } from '@marketplace/core/kinds/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  discountOf,
  Price,
  PRICE_PER_OPTIONS,
} from '@marketplace/entities/price/model';

/** A price in a line of text: what it costs, what it cost before and what for. */
@Component({
  selector: 'entity-price-label',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './price-label.html',
  styleUrl: './price-label.scss',
})
export class PriceLabel {
  readonly price = input.required<Price>();

  protected readonly discount = computed(() => discountOf(this.price()));
  protected readonly per = computed(() =>
    choiceIn(PRICE_PER_OPTIONS, this.price().per),
  );
}
