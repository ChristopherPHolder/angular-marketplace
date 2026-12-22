import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readQuantity } from '../quantity';
import { QuantityPipe } from '../quantity-pipe';

/** Quantity next to other listings. */
@Component({
  selector: 'field-quantity-comparison-cell',
  imports: [QuantityPipe],
  template: ` {{ value() | quantity: attribute().unit }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class QuantityComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readQuantity,
  });
}
