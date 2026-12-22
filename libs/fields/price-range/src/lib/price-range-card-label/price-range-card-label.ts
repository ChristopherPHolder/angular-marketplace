import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { PriceRange, readPriceRange } from '../price-range';

/** Price range on a card, where there is room for a few letters. */
@Component({
  selector: 'field-price-range-card-label',
  imports: [MoneyPipe, TextPipe],
  template: `
    @if (value() | money; as price) {
      {{ 'from {price}' | text: { price } }}
    }
  `,
})
export class PriceRangeCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<PriceRange | undefined, unknown>(undefined, {
    transform: readPriceRange,
  });
}
