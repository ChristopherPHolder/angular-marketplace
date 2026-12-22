import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { PriceRange, readPriceRange } from '../price-range';
import { PriceRangePipe } from '../price-range-pipe';

/** Price range on the page of a listing. */
@Component({
  selector: 'field-price-range-display',
  imports: [PriceRangePipe],
  template: ` {{ value() | priceRange }} `,
})
export class PriceRangeDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<PriceRange | undefined, unknown>(undefined, {
    transform: readPriceRange,
  });
}
