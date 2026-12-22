import {
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { Calendar } from '@marketplace/design-system/calendar';
import { Day } from '@marketplace/toolkit/dates';
import { PickerPopup } from '../picker-popup/picker-popup';

/** A day such as `2026-03-09`, to type or to pick from a calendar. */
@Component({
  selector: 'ds-date-picker',
  imports: [Calendar, PickerPopup],
  templateUrl: './date-picker.html',
  styleUrl: './date-picker.scss',
})
export class DatePicker implements FormValueControl<Day> {
  /** Empty as long as there is no whole date. */
  readonly value = model<Day>('');
  readonly min = input<Day>();
  readonly max = input<Day>();
  /** Days that can't be picked. Typing one makes the field invalid. */
  readonly unavailable = input<(day: Day) => boolean>(() => false);
  readonly language = input('en');
  readonly weekStart = input(1);

  /** Names the field where there is no `ds-form-field` around it. */
  readonly label = input('');
  readonly openLabel = input.required<string>();
  readonly previousLabel = input.required<string>();
  readonly nextLabel = input.required<string>();

  readonly name = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();

  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');
  protected readonly open = signal(false);
  protected readonly wrong = computed(
    () =>
      this.invalid() ||
      (this.value() !== '' && this.unavailable()(this.value())),
  );

  focus(options?: FocusOptions): void {
    this.field().nativeElement.focus(options);
  }

  protected type(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }
}
