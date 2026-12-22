import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ClockPipe } from '../clock-pipe';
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
