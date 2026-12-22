import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ScheduleEntry, readSchedule } from '../schedule';
import { WeekdaysPipe } from '../weekdays-pipe';

/** Schedule next to other listings. */
@Component({
  selector: 'field-schedule-comparison-cell',
  imports: [WeekdaysPipe],
  template: ` {{ value() | weekdays }} `,
})
export class ScheduleComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly ScheduleEntry[] | undefined, unknown>(
    undefined,
    { transform: readSchedule },
  );
}
