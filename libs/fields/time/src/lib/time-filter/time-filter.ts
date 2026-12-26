import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { Texts } from '@marketplace/core/localization/util';
import { Limit, Limits, readRange } from '@marketplace/fields/shared';

/** Beside the search results. Nobody looks for 14:30, but many for an evening. */
@Component({
  selector: 'field-time-filter',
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
export class TimeFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly limits = computed<readonly Limit[]>(() =>
    PARTS_OF_DAY.map(({ label, ...range }) => ({
      label: this.texts.text(label),
      range,
    })),
  );
}

/** In minutes after midnight. */
const PARTS_OF_DAY = [
  { label: 'Morning', min: 300, max: 719 },
  { label: 'Afternoon', min: 720, max: 1079 },
  { label: 'Evening', min: 1080, max: 1439 },
  { label: 'Night', min: 0, max: 299 },
];
