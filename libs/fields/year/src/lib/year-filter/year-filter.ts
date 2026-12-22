import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { readYear } from '../year';

/** Year beside the search results. */
@Component({
  selector: 'field-year-filter',
  imports: [Input, TextPipe],
  template: `
    <label>
      {{ 'From' | text }}
      <input
        dsInput
        inputmode="numeric"
        maxlength="4"
        autocomplete="off"
        placeholder="1990"
        value="{{ value().min }}"
        (valueChange)="limit('min', $event)"
      />
    </label>
    <label>
      {{ 'To' | text }}
      <input
        dsInput
        inputmode="numeric"
        maxlength="4"
        autocomplete="off"
        placeholder="{{ thisYear }}"
        value="{{ value().max }}"
        (valueChange)="limit('max', $event)"
      />
    </label>
  `,
  styles: `
    :host {
      display: flex;
      gap: calc(var(--space) * 2);
    }
    label {
      flex: 1;
      min-inline-size: 0;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class YearFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly thisYear = new Date().getUTCFullYear();

  /** Waits for the fourth digit: nobody means the year 20. */
  protected limit(end: keyof RangeFilter, text: string): void {
    const limit = readYear(text);
    if (text && !limit) return;
    const range = { ...this.value(), [end]: limit };
    const isSet = range.min !== undefined || range.max !== undefined;
    this.valueChange.emit(isSet ? range : undefined);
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
