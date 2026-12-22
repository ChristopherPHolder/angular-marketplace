import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readNumber } from '../number';
import { WrittenNumberPipe } from '../written-number-pipe';

/** Number next to other listings. */
@Component({
  selector: 'field-number-comparison-cell',
  imports: [WrittenNumberPipe],
  template: ` {{ value() | writtenNumber: attribute() }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class NumberComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readNumber,
  });
}
