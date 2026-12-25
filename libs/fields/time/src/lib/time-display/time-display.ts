import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ClockPipe } from '@marketplace/fields/shared';
import { readTime } from '../time';

/** Time on the page of a listing. */
@Component({
  selector: 'field-time-display',
  imports: [ClockPipe],
  template: `
    @if (value(); as time) {
      <time [attr.datetime]="time">{{ time | clock }}</time>
    }
  `,
})
export class TimeDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readTime,
  });
}
