import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Badge } from '@marketplace/design-system/badge';
import { NumberRange, readNumberRange } from '../number-range';
import { WrittenRangePipe } from '../written-range-pipe';

/** On a card, the way it is printed on boxes. Screen readers hear a sentence. */
@Component({
  selector: 'field-number-range-card-label',
  imports: [Badge, WrittenRangePipe],
  template: `
    @if (value(); as range) {
      <ds-badge
        role="img"
        [attr.aria-label]="range | writtenRange: attribute()"
        >{{
          range
            | writtenRange
              : attribute()
              : (attribute().unit === 'years' ? 'bare' : 'short')
        }}</ds-badge
      >
    }
  `,
})
export class NumberRangeCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<NumberRange | undefined, unknown>(undefined, {
    transform: readNumberRange,
  });
}
