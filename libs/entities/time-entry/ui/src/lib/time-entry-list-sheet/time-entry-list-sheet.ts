import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TIME_ENTRY_SOURCE_OPTIONS,
  TimeEntry,
} from '@marketplace/entities/time-entry/model';

import { TimeEntryTitlePipe } from '../time-entry-title-pipe';

/** All time entries as one table for paper, with sums below. */
@Component({
  selector: 'entity-time-entry-list-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, TimeEntryTitlePipe],
  templateUrl: './time-entry-list-sheet.html',
  styleUrl: './time-entry-list-sheet.scss',
})
export class TimeEntryListSheet {
  readonly timeEntries = input.required<readonly TimeEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.timeEntries();
    return {
      breakMinutes: all.reduce(
        (total, one) => total + (one.breakMinutes ?? 0),
        0,
      ),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TIME_ENTRY_SOURCE_OPTIONS = TIME_ENTRY_SOURCE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
