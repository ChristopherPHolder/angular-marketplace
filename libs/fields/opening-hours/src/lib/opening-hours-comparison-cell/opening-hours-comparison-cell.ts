import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { OpeningHours } from '@marketplace/toolkit/dates';
import { readOpeningHours } from '../opening-hours';
import { WeekdaysPipe } from '../weekdays-pipe';

/** Opening hours next to other listings. */
@Component({
  selector: 'field-opening-hours-comparison-cell',
  imports: [WeekdaysPipe],
  template: ` {{ value() | weekdays }} `,
})
export class OpeningHoursComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly OpeningHours[] | undefined, unknown>(
    undefined,
    { transform: readOpeningHours },
  );
}
