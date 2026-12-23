import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  TIME_ENTRY_STATUSES,
  TimeEntry,
  timeEntryOption,
} from '@marketplace/entities/time-entry/model';

/** Where it stands, in a word and a color: running, to approve, approved, sent back. */
@Component({
  selector: 'entity-time-entry-label',
  imports: [Badge, TextPipe],
  templateUrl: './time-entry-label.html',
  styleUrl: './time-entry-label.scss',
})
export class TimeEntryLabel {
  readonly timeEntry = input.required<TimeEntry>();

  protected readonly status = computed(() =>
    timeEntryOption(TIME_ENTRY_STATUSES, this.timeEntry().status),
  );
}
