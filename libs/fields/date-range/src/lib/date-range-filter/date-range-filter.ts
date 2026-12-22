import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { isDay } from '@marketplace/toolkit/dates';

/** Date range beside the search results. */
@Component({
  selector: 'field-date-range-filter',
  imports: [Input, TextPipe],
  template: `
    <label>
      {{ 'Starts after' | text }}
      <input
        dsInput
        type="date"
        [value]="days().min"
        [invalid]="isReversed()"
        (valueChange)="limit('min', $event)"
      />
    </label>
    <label>
      {{ 'Starts before' | text }}
      <input
        dsInput
        type="date"
        [value]="days().max"
        [invalid]="isReversed()"
        (valueChange)="limit('max', $event)"
      />
    </label>
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(9em, 1fr));
      gap: calc(var(--space) * 2);
    }
    label {
      min-inline-size: 0;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class DateRangeFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  /** A range has numbers, a date input wants `2026-03-09`. */
  protected readonly days = computed(() => {
    const { min, max } = this.value();
    return { min: dayOf(min), max: dayOf(max) };
  });
  protected readonly isReversed = computed(() => {
    const { min = -Infinity, max = Infinity } = this.value();
    return min > max;
  });

  protected limit(end: keyof RangeFilter, day: string): void {
    const time = isDay(day) ? Date.parse(day) : undefined;
    const range = { ...this.value(), [end]: time };
    const isSet = range.min !== undefined || range.max !== undefined;
    this.valueChange.emit(isSet ? range : undefined);
  }
}

function dayOf(time: number | undefined): string {
  // Anybody can write a number into the address that is no date at all.
  return time !== undefined && Math.abs(time) < 8.64e15
    ? new Date(time).toISOString().slice(0, 10)
    : '';
}

/** Filters come from an address, where anybody can write anything. */
function readRange(value: unknown): RangeFilter {
  const { min, max } = Object(value) as Record<string, unknown>;
  return {
    min: typeof min === 'number' ? min : undefined,
    max: typeof max === 'number' ? max : undefined,
  };
}
