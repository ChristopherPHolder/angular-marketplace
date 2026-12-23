import { Component, input, signal } from '@angular/core';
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

/** Everything about one time entry beside a list, in groups that fold. */
@Component({
  selector: 'entity-time-entry-detail-panel',
  imports: [DatePipe, NumberPipe, TextPipe, TimeEntryTitlePipe],
  templateUrl: './time-entry-detail-panel.html',
  styleUrl: './time-entry-detail-panel.scss',
})
export class TimeEntryDetailPanel {
  readonly timeEntry = input.required<TimeEntry>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TIME_ENTRY_SOURCE_OPTIONS = TIME_ENTRY_SOURCE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.timeEntry().id);
    this.copied.set(true);
  }
}
