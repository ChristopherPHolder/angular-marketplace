import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DayRange } from '@marketplace/toolkit/dates';
import { lengthOf, readDateRange } from '../date-range';
import { DaysPipe } from '../days-pipe';

/** Date range on the page of a listing. */
@Component({
  selector: 'field-date-range-display',
  imports: [DaysPipe, TextPipe],
  template: `
    {{ value() | days: 'long' }}
    @if (length() > 1) {
      <span class="length">{{
        '{count} days' | text: { count: length() }
      }}</span>
    }
  `,
  styles: `
    .length {
      color: var(--color-text-muted);
    }
  `,
})
export class DateRangeDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<DayRange | undefined, unknown>(undefined, {
    transform: readDateRange,
  });

  protected readonly length = computed(() => {
    const range = this.value();
    return range ? lengthOf(range) : 0;
  });
}
