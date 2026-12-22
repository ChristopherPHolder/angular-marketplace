import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Radio, RadioOption } from '@marketplace/design-system/radio';

/** Beside the search results. Nobody looks for 14:30, but many for an evening. */
@Component({
  selector: 'field-time-filter',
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
export class TimeFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly limits = computed<
    readonly { label: string; range: RangeFilter }[]
  >(() =>
    PARTS_OF_DAY.map(({ label, ...range }) => ({
      label: this.texts.text(label),
      range,
    })),
  );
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

/** In minutes after midnight. */
const PARTS_OF_DAY = [
  { label: 'Morning', min: 300, max: 719 },
  { label: 'Afternoon', min: 720, max: 1079 },
  { label: 'Evening', min: 1080, max: 1439 },
  { label: 'Night', min: 0, max: 299 },
];

/** Filters come from an address, where anybody can write anything. */
function readRange(value: unknown): RangeFilter {
  const { min, max } = Object(value) as Record<string, unknown>;
  return {
    min: typeof min === 'number' ? min : undefined,
    max: typeof max === 'number' ? max : undefined,
  };
}
