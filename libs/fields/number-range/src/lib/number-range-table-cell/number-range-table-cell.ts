import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { NumberRange, readNumberRange } from '../number-range';
import { WrittenRangePipe } from '../written-range-pipe';

/** Number range in a table, one line high. */
@Component({
  selector: 'field-number-range-table-cell',
  imports: [WrittenRangePipe],
  template: ` {{ value() | writtenRange: attribute() : 'bare' }} `,
  styles: `
    :host {
      display: block;
      text-align: var(--figures, end);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class NumberRangeTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<NumberRange | undefined, unknown>(undefined, {
    transform: readNumberRange,
  });
}
