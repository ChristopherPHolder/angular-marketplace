import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Price, readPrice, readPriceOptions } from '../price';
import { PricePipe } from '../price-pipe';

/** Next to other listings, all by the month, the kilogram, the liter or the piece. */
@Component({
  selector: 'field-price-comparison-cell',
  imports: [PricePipe],
  template: ` {{ value() | price: options().isRange : 'compared' }} `,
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

  protected readonly options = computed(() =>
    readPriceOptions(this.attribute().settings),
  );
}
