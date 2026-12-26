import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readNumber } from '../number';
import { WrittenNumberPipe } from '../written-number-pipe';

/** Number in a table, one line high. */
@Component({
  selector: 'field-number-table-cell',
  imports: [WrittenNumberPipe],
  template: ` {{ value() | writtenNumber: attribute() : 'bare' }} `,
  styles: `
    :host {
      display: block;
      text-align: var(--figures, end);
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
