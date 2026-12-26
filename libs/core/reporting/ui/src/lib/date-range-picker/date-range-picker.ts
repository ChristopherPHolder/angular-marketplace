import {
  Component,
  booleanAttribute,
  computed,
  input,
  linkedSignal,
  model,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  DateRange,
  PRESETS_AHEAD,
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
  'next-2-weeks': 'Next 2 weeks',
  'next-6-weeks': 'Next 6 weeks',
};

/** Which period a report is about: `[(range)]="range"`. */
@Component({
  selector: 'core-date-range-picker',
  imports: [TextPipe],
  templateUrl: './date-range-picker.html',
  styleUrl: './date-range-picker.scss',
  /** For whoever puts it somewhere: it needs more room then. */
  host: { '[class.with-dates]': 'hasOwnDates()' },
})
export class DateRangePicker {
  readonly range = model.required<DateRange>();
  /** Until here it is known, and from here on it is a guess. */
  readonly today = input(toDay(new Date()));

  /** For a forecast: days to come instead of days that were. */
  readonly looksAhead = input(false, { transform: booleanAttribute });

  protected readonly presets = computed(() =>
    this.looksAhead() ? PRESETS_AHEAD : RANGE_PRESETS,
  );
  protected readonly first = computed(() =>
    this.looksAhead() ? this.today() : null,
  );
  protected readonly last = computed(() =>
    this.looksAhead() ? null : this.today(),
  );
  protected readonly names = NAMES;
  protected readonly preset = computed(() =>
    presetOf(this.range(), this.today()),
  );

  /** The dates only take up room when somebody wants to choose them. */
  protected readonly hasOwnDates = linkedSignal(() => !this.preset());

  protected isChosen(preset: RangePreset): boolean {
    return !this.hasOwnDates() && preset === this.preset();
  }

  protected usePreset(event: Event): void {
    const preset = (event.target as HTMLSelectElement).value;
    this.hasOwnDates.set(!preset);
    if (preset) this.range.set(rangeOf(preset as RangePreset, this.today()));
  }

  /** Dates the wrong way around are turned, not refused. */
  protected useDates(from: string, to: string): void {
    if (!from || !to) return;
    this.range.set(from <= to ? { from, to } : { from: to, to: from });
  }
}
