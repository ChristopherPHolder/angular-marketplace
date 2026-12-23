import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { NumberRange, readNumberRange } from '../number-range';
import { WrittenRangePipe } from '../written-range-pipe';

/** Number range next to other listings. */
@Component({
  selector: 'field-number-range-comparison-cell',
  imports: [WrittenRangePipe],
  template: ` {{ value() | writtenRange: attribute() }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class NumberRangeComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<NumberRange | undefined, unknown>(undefined, {
    transform: readNumberRange,
  });
}
