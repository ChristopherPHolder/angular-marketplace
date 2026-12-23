import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DatePipe } from '@marketplace/core/localization/ui';
import { Day } from '@marketplace/toolkit/dates';
import { readDate } from '../date';

/** Date on a card, where there is room for a few letters. */
@Component({
  selector: 'field-date-card-label',
  imports: [DatePipe],
  template: ` {{ value() | date }} `,
})
export class DateCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Day | undefined, unknown>(undefined, {
    transform: readDate,
  });
}
