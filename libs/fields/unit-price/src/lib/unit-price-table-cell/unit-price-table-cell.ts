import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { UnitPrice, readUnitPrice } from '../unit-price';
import { UnitPricePipe } from '../unit-price-pipe';

/** Unit price in a table, one line high. */
@Component({
  selector: 'field-unit-price-table-cell',
  imports: [UnitPricePipe],
  template: ` {{ value() | unitPrice }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class UnitPriceTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<UnitPrice | undefined, unknown>(undefined, {
    transform: readUnitPrice,
  });
}
