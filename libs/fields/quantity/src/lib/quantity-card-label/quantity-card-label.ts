import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readQuantity } from '../quantity';
import { QuantityPipe } from '../quantity-pipe';

/** Quantity on a card, where there is room for a few letters. */
@Component({
  selector: 'field-quantity-card-label',
  imports: [QuantityPipe],
  template: `
    {{ value() | quantity }}
    @if (value()) {
      &nbsp;×
    }
  `,
})
export class QuantityCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readQuantity,
  });
}
