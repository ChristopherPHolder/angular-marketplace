import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { PriceRange, readPriceRange } from '../price-range';
import { PriceRangePipe } from '../price-range-pipe';

/** Price range next to other listings. */
@Component({
  selector: 'field-price-range-comparison-cell',
  imports: [PriceRangePipe],
  template: ` {{ value() | priceRange }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class PriceRangeComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<PriceRange | undefined, unknown>(undefined, {
    transform: readPriceRange,
  });
}
