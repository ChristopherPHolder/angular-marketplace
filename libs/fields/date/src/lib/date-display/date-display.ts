import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DatePipe } from '@marketplace/core/localization/ui';
import { Day } from '@marketplace/toolkit/dates';
import { readDate } from '../date';

/** Date on the page of a listing. */
@Component({
  selector: 'field-date-display',
  imports: [DatePipe],
  template: `
    @if (value(); as day) {
      <time [attr.datetime]="day">{{ day | date: 'long' }}</time>
    }
  `,
})
export class DateDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Day | undefined, unknown>(undefined, {
    transform: readDate,
  });
}
