import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { AgeRange, readAgeRange } from '../age-range';
import { AgesPipe } from '../ages-pipe';

/** Age range on the page of a listing. */
@Component({
  selector: 'field-age-range-display',
  imports: [AgesPipe],
  template: ` {{ value() | ages }} `,
})
export class AgeRangeDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<AgeRange | undefined, unknown>(undefined, {
    transform: readAgeRange,
  });
}
