import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { NumberRange, readNumberRange } from '../number-range';
import { WrittenRangePipe } from '../written-range-pipe';

/** Number range on the page of a listing. */
@Component({
  selector: 'field-number-range-display',
  imports: [WrittenRangePipe],
  template: ` {{ value() | writtenRange: attribute() }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class NumberRangeDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<NumberRange | undefined, unknown>(undefined, {
    transform: readNumberRange,
  });
}
