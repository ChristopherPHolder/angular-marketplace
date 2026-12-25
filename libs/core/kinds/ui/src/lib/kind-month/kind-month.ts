import { Component, computed, input, signal } from '@angular/core';
import { Kind, Thing, dateField, datedBy } from '@marketplace/core/kinds/util';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { KindName } from '../kind-name/kind-name';
import { ThingsPipe } from '../things-pipe';

/** On a calendar, one month at a time. */
@Component({
  selector: 'core-kind-month',
  imports: [DatePipe, KindName, NumberPipe, TextPipe, ThingsPipe],
  templateUrl: './kind-month.html',
  styleUrl: './kind-month.scss',
})
export class KindMonth<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly field = computed(() => dateField(this.kind()));
  private readonly dated = computed(() => datedBy(this.all(), this.field()));
  /** How many months from the last one that has something. */
  private readonly offset = signal(0);
  protected readonly first = computed(() => {
    const start = this.dated().at(-1)?.at ?? '2026-01-01';
    const [year, month] = start.split('-').map(Number);
    return new Date(Date.UTC(year, month - 1 + this.offset(), 1)).toISOString();
  });
  protected readonly days = computed(() => {
    const first = new Date(this.first());
    const month = first.getUTCMonth();
    const from = Date.UTC(
      first.getUTCFullYear(),
      month,
      1 - ((first.getUTCDay() + 6) % 7),
    );
    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(from + index * 86_400_000);
      const key = day.toISOString().slice(0, 10);
      return {
        key,
        number: day.getUTCDate(),
        isInMonth: day.getUTCMonth() === month,
        all: this.dated()
          .filter(({ at }) => at.startsWith(key))
          .map(({ one }) => one),
      };
    });
  });
  protected readonly inMonth = computed(() =>
    this.days().reduce(
      (count, day) => count + (day.isInMonth ? day.all.length : 0),
      0,
    ),
  );

  protected turn(months: number): void {
    this.offset.update((offset) => offset + months);
  }
}
