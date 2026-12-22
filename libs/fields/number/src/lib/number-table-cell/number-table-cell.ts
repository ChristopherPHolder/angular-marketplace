import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readNumber } from '../number';
import { NumberWithUnitPipe } from '../number-with-unit-pipe';

/** Number in a table, one line high. */
@Component({
  selector: 'field-number-table-cell',
  imports: [NumberWithUnitPipe],
  template: ` {{ value() | numberWithUnit }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class NumberTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readNumber,
  });
}
