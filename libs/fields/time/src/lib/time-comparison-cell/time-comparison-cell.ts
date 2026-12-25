import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ClockPipe } from '@marketplace/fields/shared';
import { readTime } from '../time';

/** Time next to other listings. */
@Component({
  selector: 'field-time-comparison-cell',
  imports: [ClockPipe],
  template: ` {{ value() | clock }} `,
})
export class TimeComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readTime,
  });
}
