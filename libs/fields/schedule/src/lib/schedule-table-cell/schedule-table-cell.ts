import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ScheduleEntry, readSchedule } from '../schedule';
import { WeekdaysPipe } from '../weekdays-pipe';

/** Schedule in a table, one line high. */
@Component({
  selector: 'field-schedule-table-cell',
  imports: [WeekdaysPipe],
  template: ` {{ value() | weekdays }} `,
})
export class ScheduleTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly ScheduleEntry[] | undefined, unknown>(
    undefined,
    { transform: readSchedule },
  );
}
