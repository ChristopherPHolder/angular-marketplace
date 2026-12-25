import { Component, computed, input, output } from '@angular/core';
import { RangeFilter } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Radio, RadioOption } from '@marketplace/design-system/radio';

/** One of a few ranges people think in, such as "Up to 2 hours". */
export interface Limit {
  /** In the language of the market. */
  readonly label: string;
  readonly range: RangeFilter;
}

/** Ranges to choose one of, where nobody would type the numbers. */
@Component({
  selector: 'field-limits',
  imports: [Radio, RadioOption, TextPipe],
  template: `
    <ds-radio
      [label]="label() | text"
      [value]="current()"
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
export class Limits {
  readonly label = input.required<string>();
  readonly limits = input.required<readonly Limit[]>();
  readonly value = input.required<RangeFilter>();
  readonly chosen = output<RangeFilter | undefined>();

  protected readonly current = computed(() => {
    const { min, max } = this.value();
    const limit = this.limits().find(
      ({ range }) => range.min === min && range.max === max,
    );
    return limit?.label ?? '';
  });

  protected choose(label: string): void {
    this.chosen.emit(this.limits().find((one) => one.label === label)?.range);
  }
}
