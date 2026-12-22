import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { PriceRange, readPriceRange } from '../price-range';
import { PriceRangePipe } from '../price-range-pipe';

/** Price range in a table, one line high. */
@Component({
  selector: 'field-price-range-table-cell',
  imports: [PriceRangePipe],
  template: ` {{ value() | priceRange }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class PriceRangeTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<PriceRange | undefined, unknown>(undefined, {
    transform: readPriceRange,
  });
}
