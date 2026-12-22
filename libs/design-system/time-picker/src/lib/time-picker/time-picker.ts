import {
  Component,
  ElementRef,
  LOCALE_ID,
  booleanAttribute,
  computed,
  inject,
  input,
  model,
  numberAttribute,
  output,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import type { FormValueControl } from '@angular/forms/signals';

/** A time of day such as `14:30`: typed into a field, or picked from slots. */
@Component({
  selector: 'ds-time-picker',
  templateUrl: './time-picker.html',
  styleUrl: './time-picker.scss',
})
export class TimePicker implements FormValueControl<string> {
  /** Hours and minutes, such as `09:00`. Empty while nothing is picked. */
  readonly value = model('');
  readonly look = input<'field' | 'slots'>('field');
  /** Leave it out inside a form field, which has its own label. */
  readonly label = input<string>();
  readonly min = input<string>();
  readonly max = input<string>();
  /** Minutes between two slots. */
  readonly step = input(30, { transform: numberAttribute });
  /** Slots that are taken. */
  readonly unavailable = input<readonly string[]>([]);
  /** The language slots are written in: `14:30` or `2:30 PM`. */
  readonly locale = input(inject(LOCALE_ID));

  readonly name = input(inject(UniqueIds).next('ds-time-picker'));
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  private readonly format = computed(
    () =>
      new Intl.DateTimeFormat(this.locale(), {
        timeStyle: 'short',
        timeZone: 'UTC',
      }),
  );
  protected readonly slots = computed(() => {
    const first = minutesOf(this.min() || '00:00');
    const last = minutesOf(this.max() || '23:59');
    const step = Math.max(1, this.step());
    const count = Math.max(0, Math.floor((last - first) / step) + 1);
    return Array.from({ length: count }, (_, index) => {
      const minutes = first + index * step;
      const time = timeOf(minutes);
      return {
        time,
        text: this.format().format(minutes * 60_000),
        taken: this.unavailable().includes(time),
      };
    });
  });

  focus(options?: FocusOptions): void {
    const target =
      this.host.querySelector<HTMLElement>('input:checked') ??
      this.host.querySelector<HTMLElement>('input:enabled');
    target?.focus(options);
  }

  protected leave(event: FocusEvent): void {
    // Going from slot to slot isn't leaving.
    if (!this.host.contains(event.relatedTarget as Node | null)) {
      this.touch.emit();
    }
  }
}

function minutesOf(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function timeOf(minutes: number): string {
  return [Math.floor(minutes / 60), minutes % 60]
    .map((part) => String(part).padStart(2, '0'))
    .join(':');
}
