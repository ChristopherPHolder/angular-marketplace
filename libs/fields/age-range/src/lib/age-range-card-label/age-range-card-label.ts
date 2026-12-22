import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Badge } from '@marketplace/design-system/badge';
import { AgeRange, readAgeRange } from '../age-range';
import { AgesPipe } from '../ages-pipe';

/** On a card, the way it is printed on boxes. Screen readers hear a sentence. */
@Component({
  selector: 'field-age-range-card-label',
  imports: [AgesPipe, Badge],
  template: `
    @if (value(); as ages) {
      <ds-badge role="img" [attr.aria-label]="ages | ages">{{
        ages | ages: 'short'
      }}</ds-badge>
    }
  `,
})
export class AgeRangeCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<AgeRange | undefined, unknown>(undefined, {
    transform: readAgeRange,
  });
}
