import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DatePipe } from '@marketplace/core/localization/ui';
import { Day } from '@marketplace/toolkit/dates';
import { readDate } from '../date';

/** Date in a table, one line high. */
@Component({
  selector: 'field-date-table-cell',
  imports: [DatePipe],
  template: `
    @if (value(); as day) {
      <time [attr.datetime]="day">{{ day | date }}</time>
    }
  `,
  styles: `
    :host {
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DateTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Day | undefined, unknown>(undefined, {
    transform: readDate,
  });
}
