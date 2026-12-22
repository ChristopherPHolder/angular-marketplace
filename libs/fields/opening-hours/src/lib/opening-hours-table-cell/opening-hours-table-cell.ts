import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { OpeningHours } from '@marketplace/toolkit/dates';
import { readOpeningHours } from '../opening-hours';
import { WeekdaysPipe } from '../weekdays-pipe';

/** Opening hours in a table, one line high. */
@Component({
  selector: 'field-opening-hours-table-cell',
  imports: [WeekdaysPipe],
  template: ` {{ value() | weekdays }} `,
})
export class OpeningHoursTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly OpeningHours[] | undefined, unknown>(
    undefined,
    { transform: readOpeningHours },
  );
}
