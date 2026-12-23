import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  TIME_ENTRY_SOURCE_OPTIONS,
  TIME_ENTRY_STATUSES,
  TimeEntry,
} from '@marketplace/entities/time-entry/model';

/** How many time entries there are of each kind and what they add up to. */
@Component({
  selector: 'entity-time-entry-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './time-entry-breakdown.html',
  styleUrl: './time-entry-breakdown.scss',
})
export class TimeEntryBreakdown {
  readonly timeEntries = input.required<readonly TimeEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'source'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? TIME_ENTRY_STATUSES : TIME_ENTRY_SOURCE_OPTIONS;
    const all = this.timeEntries();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.breakMinutes ?? 0), 0),
      };
    });
  });
}
