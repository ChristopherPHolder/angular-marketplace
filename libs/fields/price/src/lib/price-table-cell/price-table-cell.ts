import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Price, readPrice, readPriceOptions } from '../price';
import { PricePipe } from '../price-pipe';

/** Price in a table, one line high. */
@Component({
  selector: 'field-price-table-cell',
  imports: [PricePipe],
  template: ` {{ value() | price: options().isRange }} `,
  styles: `
    :host {
      display: block;
      text-align: var(--figures, end);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class PriceTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Price | undefined, unknown>(undefined, {
    transform: readPrice,
  });

  protected readonly options = computed(() =>
    readPriceOptions(this.attribute().settings),
  );
}
