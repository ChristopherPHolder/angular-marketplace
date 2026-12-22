import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { AgeRange, readAgeRange } from '../age-range';
import { AgesPipe } from '../ages-pipe';

/** Age range in a table, one line high. */
@Component({
  selector: 'field-age-range-table-cell',
  imports: [AgesPipe],
  template: ` {{ value() | ages: 'short' }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class AgeRangeTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<AgeRange | undefined, unknown>(undefined, {
    transform: readAgeRange,
  });
}
