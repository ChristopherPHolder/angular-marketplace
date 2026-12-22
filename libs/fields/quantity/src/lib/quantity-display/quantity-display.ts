import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readQuantity } from '../quantity';
import { QuantityPipe } from '../quantity-pipe';

/** Quantity on the page of a listing. */
@Component({
  selector: 'field-quantity-display',
  imports: [QuantityPipe],
  template: ` {{ value() | quantity: attribute().unit }} `,
})
export class QuantityDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readQuantity,
  });
}
