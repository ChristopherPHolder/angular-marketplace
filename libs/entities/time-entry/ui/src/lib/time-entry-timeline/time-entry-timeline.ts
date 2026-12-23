import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TIME_ENTRY_SOURCE_OPTIONS,
  TimeEntry,
} from '@marketplace/entities/time-entry/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TimeEntryTitlePipe } from '../time-entry-title-pipe';

/** Time entries in the order of clocked in, month by month. */
@Component({
  selector: 'entity-time-entry-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, TimeEntryTitlePipe],
  templateUrl: './time-entry-timeline.html',
  styleUrl: './time-entry-timeline.scss',
})
export class TimeEntryTimeline {
  readonly timeEntries = input.required<readonly TimeEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.timeEntries()
      .filter((one) => one.startedAt)
      .sort((a, b) => (a.startedAt ?? '').localeCompare(b.startedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, TimeEntry[]>();
    for (const one of dated) {
      const month = (one.startedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TIME_ENTRY_SOURCE_OPTIONS = TIME_ENTRY_SOURCE_OPTIONS;
}
