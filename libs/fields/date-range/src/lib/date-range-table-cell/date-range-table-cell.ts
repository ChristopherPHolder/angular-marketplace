import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DayRange } from '@marketplace/toolkit/dates';
import { readDateRange } from '../date-range';
import { DaysPipe } from '../days-pipe';

/** Date range in a table, one line high. */
@Component({
  selector: 'field-date-range-table-cell',
  imports: [DaysPipe],
  template: ` {{ value() | days }} `,
  styles: `
    :host {
      white-space: nowrap;
    }
  `,
})
export class DateRangeTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<DayRange | undefined, unknown>(undefined, {
    transform: readDateRange,
  });
}
