import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';

/** Beside the search results. People know an age, not a range: it finds what is suitable from that age on. */
@Component({
  selector: 'field-age-range-filter',
  imports: [Input, TextPipe],
  template: `
    <label>
      {{ 'Age' | text }}
      <input
        dsInput
        #age
        type="number"
        inputmode="numeric"
        min="0"
        max="120"
        value="{{ value().max }}"
        (change)="search(age.value())"
      />
    </label>
    {{ 'years' | text }}
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    label {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    input {
      inline-size: 6em;
    }
  `,
})
export class AgeRangeFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  protected search(age: string): void {
    this.valueChange.emit(age ? { max: Number(age) } : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readRange(value: unknown): RangeFilter {
  const { min, max } = Object(value) as Record<string, unknown>;
  return {
    min: typeof min === 'number' ? min : undefined,
    max: typeof max === 'number' ? max : undefined,
  };
}
