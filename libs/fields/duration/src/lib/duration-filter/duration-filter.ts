import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { durationUnit, writeDuration } from '../duration';

/** Duration beside the search results. */
@Component({
  selector: 'field-duration-filter',
  imports: [Radio, RadioOption, TextPipe],
  template: `
    <ds-radio
      [label]="attribute().label | text"
      [value]="chosen()"
      (valueChange)="choose($event)"
    >
      <ds-radio-option value="">{{ 'Any' | text }}</ds-radio-option>
      @for (limit of limits(); track limit.label) {
        <ds-radio-option [value]="limit.label">{{
          limit.label
        }}</ds-radio-option>
      }
    </ds-radio>
  `,
})
export class DurationFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly limits = computed<
    readonly { label: string; range: RangeFilter }[]
  >(() => {
    const unit = durationUnit(this.attribute().unit);
    return LIMITS[unit].map((max) => ({
      label: this.texts.text('Up to {duration}', {
        duration: writeDuration(max, unit, this.texts.language(), 'long'),
      }),
      range: { max },
    }));
  });
  protected readonly chosen = computed(() => {
    const { min, max } = this.value();
    const limit = this.limits().find(
      ({ range }) => range.min === min && range.max === max,
    );
    return limit?.label ?? '';
  });

  protected choose(label: string): void {
    const limit = this.limits().find((one) => one.label === label);
    this.valueChange.emit(limit?.range);
  }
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

/** Filters come from an address, where anybody can write anything. */
function readRange(value: unknown): RangeFilter {
  const { min, max } = Object(value) as Record<string, unknown>;
  return {
    min: typeof min === 'number' ? min : undefined,
    max: typeof max === 'number' ? max : undefined,
  };
}
