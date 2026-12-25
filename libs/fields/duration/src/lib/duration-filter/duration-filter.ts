import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { Texts } from '@marketplace/core/localization/util';
import { Limit, Limits, readRange } from '@marketplace/fields/shared';
import { durationUnit, writeDuration } from '../duration';

/** Duration beside the search results. */
@Component({
  selector: 'field-duration-filter',
  imports: [Limits],
  template: `
    <field-limits
      [label]="attribute().label"
      [limits]="limits()"
      [value]="value()"
      (chosen)="valueChange.emit($event)"
    />
  `,
})
export class DurationFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly limits = computed<readonly Limit[]>(() => {
    const unit = durationUnit(this.attribute().unit);
    return LIMITS[unit].map((max) => ({
      label: this.texts.text('Up to {duration}', {
        duration: writeDuration(max, unit, this.texts.language(), 'long'),
      }),
      range: { max },
    }));
  });
}

/** What makes sense depends on what is measured: a haircut or a lease. */
const LIMITS = {
  min: [30, 60, 120, 240],
  h: [1, 2, 4, 8],
  day: [1, 3, 7, 14],
  week: [1, 2, 4, 8],
  month: [1, 3, 6, 12],
  year: [1, 2, 5, 10],
};
