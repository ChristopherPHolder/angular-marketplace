import {
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  input,
  linkedSignal,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { Calendar } from '@marketplace/design-system/calendar';
import { PickerPopup } from '@marketplace/design-system/date-picker';
import { Day, DayRange, daysIn } from '@marketplace/toolkit/dates';

export interface DateRangePreset {
  readonly label: string;
  readonly range: DayRange;
}

const NOTHING: DayRange = { from: '', to: '' };

/** A first and a last day, to type or to pick from one calendar. */
@Component({
  selector: 'ds-date-range-picker',
  imports: [Calendar, PickerPopup],
  templateUrl: './date-range-picker.html',
  styleUrl: './date-range-picker.scss',
  host: { role: 'group', '[attr.aria-label]': 'label() || null' },
})
export class DateRangePicker implements FormValueControl<DayRange | null> {
  /** Only ever a whole range: `null` until both days are known. */
  readonly value = model<DayRange | null>(null);
  readonly earliest = input<Day>();
  readonly latest = input<Day>();
  /** No range goes across these days. */
  readonly unavailable = input<(day: Day) => boolean>(() => false);
  /** Ranges to pick with one press, such as "Next weekend". */
  readonly presets = input<readonly DateRangePreset[]>([]);
  readonly language = input('en');
  readonly weekStart = input(1);

  /** Names the two fields together where there is no `ds-form-field`. */
  readonly label = input('');
  readonly fromLabel = input.required<string>();
  readonly toLabel = input.required<string>();
  readonly openLabel = input.required<string>();
  readonly previousLabel = input.required<string>();
  readonly nextLabel = input.required<string>();

  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();

  private readonly firstField =
    viewChild.required<ElementRef<HTMLInputElement>>('firstField');
  protected readonly open = signal(false);
  /** What is in the fields, also when it is only half of a range. */
  protected readonly draft = linkedSignal(() => this.value() ?? NOTHING);
  protected readonly wrong = computed(() => {
    const { from, to } = this.draft();
    return this.invalid() || Boolean(from && to && !this.isPossible(from, to));
  });

  focus(options?: FocusOptions): void {
    this.firstField().nativeElement.focus(options);
  }

  /** The first press starts a range, the second ends it. */
  protected pick(day: Day, popup: PickerPopup): void {
    const { from, to } = this.draft();
    if (from && !to && this.isPossible(from, day)) {
      this.use({ from, to: day });
      popup.close();
    } else {
      this.use({ from: day, to: '' });
    }
  }

  protected type(end: keyof DayRange, event: Event): void {
    const { value } = event.target as HTMLInputElement;
    this.use({ ...this.draft(), [end]: value });
  }

  protected usePreset({ range }: DateRangePreset, popup: PickerPopup): void {
    this.use(range);
    popup.close();
  }

  private use(draft: DayRange): void {
    const { from, to } = draft;
    this.value.set(from && to && this.isPossible(from, to) ? draft : null);
    // After the value, which would clear it again.
    this.draft.set(draft);
  }

  private isPossible(from: Day, to: Day): boolean {
    const [earliest, latest] = [this.earliest(), this.latest()];
    return (
      from <= to &&
      !(earliest && from < earliest) &&
      !(latest && to > latest) &&
      !daysIn({ from, to }).some(this.unavailable())
    );
  }
}
