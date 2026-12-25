import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { isDay } from '@marketplace/toolkit/dates';
import { readRange } from '../read';

/** A stay is found by its first day. */
const LABELS: Readonly<Record<string, readonly [string, string]>> = {
  date: ['From', 'To'],
  'date-range': ['Starts after', 'Starts before'],
};

/** Beside the search results, for everything with a day. */
@Component({
  selector: 'field-day-filter',
  imports: [Input, TextPipe],
  template: `
    <label>
      {{ labels()[0] | text }}
      <input
        dsInput
        type="date"
        [value]="days().min"
        [invalid]="isReversed()"
        (valueChange)="limit('min', $event)"
      />
    </label>
    <label>
      {{ labels()[1] | text }}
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
export class DayFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly labels = computed(
    () => LABELS[this.attribute().type] ?? LABELS['date'],
  );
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
