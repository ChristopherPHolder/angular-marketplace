import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TIME_ENTRY_SOURCE_OPTIONS,
  TIME_ENTRY_STATUSES,
  TimeEntry,
} from '@marketplace/entities/time-entry/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TimeEntryTitlePipe } from '../time-entry-title-pipe';

/** Time entries in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-time-entry-board',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, TimeEntryTitlePipe],
  templateUrl: './time-entry-board.html',
  styleUrl: './time-entry-board.scss',
})
export class TimeEntryBoard {
  readonly timeEntries = input.required<readonly TimeEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    TIME_ENTRY_STATUSES.map((status) => {
      const all = this.timeEntries().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.breakMinutes ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TIME_ENTRY_SOURCE_OPTIONS = TIME_ENTRY_SOURCE_OPTIONS;
}
