import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';

/** Beside the search results. People know how old or how many they are, not a range: it finds where that fits. */
@Component({
  selector: 'field-number-range-filter',
  imports: [Input, TextPipe],
  template: `
    <input
      dsInput
      #own
      type="number"
      step="any"
      inputmode="decimal"
      [attr.aria-label]="attribute().label | text"
      value="{{ value().max }}"
      (change)="search(own.value())"
    />
    {{ attribute().unit | text }}
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    input {
      inline-size: 6em;
    }
  `,
})
export class NumberRangeFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  protected search(own: string): void {
    this.valueChange.emit(own ? { max: Number(own) } : undefined);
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
