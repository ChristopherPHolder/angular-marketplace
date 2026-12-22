import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Weight, readWeight } from '../weight';
import { WeightPipe } from '../weight-pipe';

/** Weight in a table, one line high. */
@Component({
  selector: 'field-weight-table-cell',
  imports: [WeightPipe],
  template: ` {{ value() | weight: attribute().unit }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class WeightTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Weight | undefined, unknown>(undefined, {
    transform: readWeight,
  });
}
