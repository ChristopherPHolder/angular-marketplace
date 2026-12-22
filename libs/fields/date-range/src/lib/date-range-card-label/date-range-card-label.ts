import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DayRange } from '@marketplace/toolkit/dates';
import { readDateRange } from '../date-range';
import { DaysPipe } from '../days-pipe';

/** Date range on a card, where there is room for a few letters. */
@Component({
  selector: 'field-date-range-card-label',
  imports: [DaysPipe],
  template: ` {{ value() | days }} `,
})
export class DateRangeCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<DayRange | undefined, unknown>(undefined, {
    transform: readDateRange,
  });
}
