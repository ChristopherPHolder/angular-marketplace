import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { InstalledApp } from '@marketplace/entities/installed-app/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { InstalledAppTitlePipe } from '../installed-app-title-pipe';

/** Installed apps on a calendar, one month at a time, by installed. */
@Component({
  selector: 'entity-installed-app-month',
  imports: [DatePipe, InstalledAppTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './installed-app-month.html',
  styleUrl: './installed-app-month.scss',
})
export class InstalledAppMonth {
  readonly installedApps = input.required<readonly InstalledApp[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  /** How many months from the first one that has something. */
  private readonly offset = signal(0);
  private readonly start = computed(() => {
    const dates = this.installedApps().flatMap((one) =>
      one.installedAt ? [one.installedAt] : [],
    );
    return dates.sort().at(-1) ?? '2026-01-01';
  });
  protected readonly first = computed(() => {
    const [year, month] = this.start().split('-').map(Number);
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
        all: this.installedApps().filter((one) =>
          one.installedAt?.startsWith(key),
        ),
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
