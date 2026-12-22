import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { AgeRange, readAgeRange } from '../age-range';
import { AgesPipe } from '../ages-pipe';

/** Age range next to other listings. */
@Component({
  selector: 'field-age-range-comparison-cell',
  imports: [AgesPipe],
  template: ` {{ value() | ages }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class AgeRangeComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<AgeRange | undefined, unknown>(undefined, {
    transform: readAgeRange,
  });
}
