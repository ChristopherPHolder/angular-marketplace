import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { readQuantity } from '../quantity';

/** Quantity in a table, one line high. */
@Component({
  selector: 'field-quantity-table-cell',
  imports: [NumberPipe],
  template: ` {{ value() | number }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class QuantityTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readQuantity,
  });
}
