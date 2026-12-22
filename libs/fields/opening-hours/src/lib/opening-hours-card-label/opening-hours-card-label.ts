import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Icon } from '@marketplace/design-system/icon';
import { OpeningHours } from '@marketplace/toolkit/dates';
import { readOpeningHours } from '../opening-hours';
import { WeekdaysPipe } from '../weekdays-pipe';

/** On a card, which only has room for the days. */
@Component({
  selector: 'field-opening-hours-card-label',
  imports: [Icon, WeekdaysPipe],
  template: `
    @if (value(); as hours) {
      <ds-icon name="clock" /> {{ hours | weekdays }}
    }
  `,
})
export class OpeningHoursCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly OpeningHours[] | undefined, unknown>(
    undefined,
    { transform: readOpeningHours },
  );
}
