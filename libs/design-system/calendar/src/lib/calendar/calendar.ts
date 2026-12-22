import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  linkedSignal,
  model,
  output,
} from '@angular/core';
import {
  addDays,
  addMonths,
  Day,
  dayAt,
  DayRange,
  isDay,
  weekdayOf,
} from '@marketplace/toolkit/dates';

const WEEK = [0, 1, 2, 3, 4, 5, 6];
/** Always as many, so the calendar keeps its height from month to month. */
const WEEKS_SHOWN = [0, 1, 2, 3, 4, 5];

/** A month to pick a day from. Days are text such as `2026-03-09`. */
@Component({
  selector: 'ds-calendar',
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class Calendar {
  readonly value = model<Day>('');
  /** Marks a stretch of days. `to` may be empty while it is being picked. */
  readonly range = input<DayRange | null>(null);
  readonly min = input<Day>();
  readonly max = input<Day>();
  /** Days that are shown but can't be picked, such as booked ones. */
  readonly unavailable = input<(day: Day) => boolean>(() => false);
  /** A word under the number, such as a price per night. */
  readonly note = input<(day: Day) => string>(() => '');
  readonly language = input('en');
  /** From 1 for Monday to 7 for Sunday. */
  readonly weekStart = input(1);
  readonly today = input<Day>(
    dayAt(new Date(), Intl.DateTimeFormat().resolvedOptions().timeZone),
  );
  readonly previousLabel = input.required<string>();
  readonly nextLabel = input.required<string>();
  /** Also when the day was picked before, which `value` stays silent about. */
  readonly picked = output<Day>();

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);

  private readonly start = computed(
    () =>
      [this.value(), this.range()?.from ?? ''].find(isDay) ??
      this.within(this.today()),
  );
  /** The one day Tab stops at. The month around it is the one that is shown. */
  protected readonly current = linkedSignal(() => this.start());

  private readonly firstOfMonth = computed(
    () => `${this.current().slice(0, 7)}-01`,
  );
  protected readonly monthName = computed(() =>
    this.format(this.firstOfMonth(), { month: 'long', year: 'numeric' }),
  );
  private readonly firstShown = computed(() => {
    const first = this.firstOfMonth();
    return addDays(first, -((weekdayOf(first) - this.weekStart() + 7) % 7));
  });
  protected readonly weekdays = computed(() =>
    WEEK.map((index) => {
      const day = addDays(this.firstShown(), index);
      return {
        short: this.format(day, { weekday: 'short' }),
        long: this.format(day, { weekday: 'long' }),
      };
    }),
  );
  protected readonly weeks = computed(() =>
    WEEKS_SHOWN.map((week) =>
      WEEK.map((index) =>
        this.describe(addDays(this.firstShown(), week * 7 + index)),
      ),
    ),
  );
  protected readonly previous = computed(() => this.monthFromHere(-1));
  protected readonly next = computed(() => this.monthFromHere(1));

  protected pick(day: Day): void {
    if (!this.isAvailable(day)) return;
    this.current.set(day);
    this.value.set(day);
    this.picked.emit(day);
  }

  protected move(event: KeyboardEvent): void {
    const to = this.destination(event);
    if (!to) return;
    event.preventDefault();
    this.current.set(this.within(to));
    afterNextRender(
      {
        read: () =>
          this.host.querySelector<HTMLElement>('td [tabindex="0"]')?.focus(),
      },
      { injector: this.injector },
    );
  }

  private destination(event: KeyboardEvent): Day | undefined {
    const day = this.current();
    const inWeek = (weekdayOf(day) - this.weekStart() + 7) % 7;
    const sideways = this.host.matches(':dir(rtl)') ? -1 : 1;
    switch (event.key) {
      case 'ArrowLeft':
        return addDays(day, -sideways);
      case 'ArrowRight':
        return addDays(day, sideways);
      case 'ArrowUp':
        return addDays(day, -7);
      case 'ArrowDown':
        return addDays(day, 7);
      case 'Home':
        return addDays(day, -inWeek);
      case 'End':
        return addDays(day, 6 - inWeek);
      case 'PageUp':
        return addMonths(day, event.shiftKey ? -12 : -1);
      case 'PageDown':
        return addMonths(day, event.shiftKey ? 12 : 1);
      default:
        return undefined;
    }
  }

  private describe(day: Day) {
    const { from, to } = this.range() ?? { from: '', to: '' };
    const note = this.note()(day);
    const name = this.format(day, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return {
      day,
      number: this.format(day, { day: 'numeric' }),
      name: note ? `${name}, ${note}` : name,
      note,
      outside: day.slice(0, 7) !== this.current().slice(0, 7),
      available: this.isAvailable(day),
      selected: day === this.value() || day === from || day === to,
      from: day === from && to > from,
      to: day === to && to > from,
      between: Boolean(from && to) && day > from && day < to,
    };
  }

  private isAvailable(day: Day): boolean {
    return this.within(day) === day && !this.unavailable()(day);
  }

  private within(day: Day): Day {
    const [min, max] = [this.min(), this.max()];
    if (min && day < min) return min;
    return max && day > max ? max : day;
  }

  /** Nothing when that month has no day that could be picked. */
  private monthFromHere(amount: number): Day | undefined {
    const day = this.within(addMonths(this.current(), amount));
    return day.slice(0, 7) === this.current().slice(0, 7) ? undefined : day;
  }

  private format(day: Day, options: Intl.DateTimeFormatOptions): string {
    return new Intl.DateTimeFormat(this.language(), {
      ...options,
      timeZone: 'UTC',
    }).format(new Date(`${day}T00:00:00Z`));
  }
}
