import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Price, readPrice } from '../price';
import { PricePipe } from '../price-pipe';

/** Price next to other listings. */
@Component({
  selector: 'field-price-comparison-cell',
  imports: [PricePipe],
  template: ` {{ value() | price }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class PriceComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Price | undefined, unknown>(undefined, {
    transform: readPrice,
  });
}
