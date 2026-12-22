import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Icon } from '@marketplace/design-system/icon';
import { ScheduleEntry, readSchedule, showsOpening } from '../schedule';
import { WeekdaysPipe } from '../weekdays-pipe';

/** Schedule on a card, where there is room for a few letters. */
@Component({
  selector: 'field-schedule-card-label',
  imports: [Icon, WeekdaysPipe],
  template: `
    @if (value(); as entries) {
      <ds-icon [name]="isOpening() ? 'clock' : 'calendar'" />
      {{ entries | weekdays }}
    }
  `,
})
export class ScheduleCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly ScheduleEntry[] | undefined, unknown>(
    undefined,
    { transform: readSchedule },
  );

  protected readonly isOpening = computed(() =>
    showsOpening(this.attribute().settings),
  );
}
