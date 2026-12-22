import { Component, computed, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  DateRange,
  RANGE_PRESETS,
  RangePreset,
  presetOf,
  rangeOf,
  toDay,
} from '@marketplace/core/reporting/util';

const NAMES: Record<RangePreset, string> = {
  'last-7-days': 'Last 7 days',
  'last-30-days': 'Last 30 days',
  'last-90-days': 'Last 90 days',
  'this-month': 'This month',
  'last-month': 'Last month',
  'this-year': 'This year',
};

/** Which period a report is about: `[(range)]="range"`. */
@Component({
  selector: 'core-date-range-picker',
  imports: [TextPipe],
  templateUrl: './date-range-picker.html',
  styleUrl: './date-range-picker.scss',
})
export class DateRangePicker {
  readonly range = model.required<DateRange>();
  /** The last day there are numbers for. */
  readonly today = input(toDay(new Date()));

  protected readonly presets = RANGE_PRESETS;
  protected readonly names = NAMES;
  protected readonly preset = computed(() =>
    presetOf(this.range(), this.today()),
  );

  protected usePreset(event: Event): void {
    const preset = (event.target as HTMLSelectElement).value;
    if (preset) this.range.set(rangeOf(preset as RangePreset, this.today()));
  }

  /** Dates the wrong way around are turned, not refused. */
  protected useDates(from: string, to: string): void {
    if (!from || !to) return;
    this.range.set(from <= to ? { from, to } : { from: to, to: from });
  }
}
