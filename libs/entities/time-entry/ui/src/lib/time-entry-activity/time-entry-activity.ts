import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { TimeEntry } from '@marketplace/entities/time-entry/model';

import { TimeEntryTitlePipe } from '../time-entry-title-pipe';

/** What happened to one time entry and what is still ahead, from its dates. */
@Component({
  selector: 'entity-time-entry-activity',
  imports: [DatePipe, NumberPipe, TextPipe, TimeEntryTitlePipe],
  templateUrl: './time-entry-activity.html',
  styleUrl: './time-entry-activity.scss',
})
export class TimeEntryActivity {
  readonly timeEntry = input.required<TimeEntry>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Clocked in', at: this.timeEntry().startedAt },
      { label: 'Clocked out', at: this.timeEntry().endedAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
