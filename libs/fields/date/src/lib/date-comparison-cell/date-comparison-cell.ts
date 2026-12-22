import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DatePipe } from '@marketplace/core/localization/ui';
import { Day } from '@marketplace/toolkit/dates';
import { readDate } from '../date';

/** Date next to other listings. */
@Component({
  selector: 'field-date-comparison-cell',
  imports: [DatePipe],
  template: ` {{ value() | date }} `,
})
export class DateComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Day | undefined, unknown>(undefined, {
    transform: readDate,
  });
}
