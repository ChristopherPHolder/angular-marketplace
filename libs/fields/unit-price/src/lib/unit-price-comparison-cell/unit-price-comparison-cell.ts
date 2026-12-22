import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ByTheUnitPipe } from '../by-the-unit-pipe';
import { UnitPrice, readUnitPrice } from '../unit-price';

/** Next to other listings, all by the kilogram, the liter or the piece. */
@Component({
  selector: 'field-unit-price-comparison-cell',
  imports: [ByTheUnitPipe],
  template: ` {{ value() | byTheUnit }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class UnitPriceComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<UnitPrice | undefined, unknown>(undefined, {
    transform: readUnitPrice,
  });
}
