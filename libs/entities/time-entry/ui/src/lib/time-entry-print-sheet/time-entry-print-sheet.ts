import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TIME_ENTRY_SOURCE_OPTIONS,
  TimeEntry,
} from '@marketplace/entities/time-entry/model';

import { TimeEntryLabel } from '../time-entry-label/time-entry-label';
import { TimeEntryTitlePipe } from '../time-entry-title-pipe';

/** One time entry on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-time-entry-print-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, TimeEntryLabel, TimeEntryTitlePipe],
  templateUrl: './time-entry-print-sheet.html',
  styleUrl: './time-entry-print-sheet.scss',
})
export class TimeEntryPrintSheet {
  readonly timeEntry = input.required<TimeEntry>();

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
