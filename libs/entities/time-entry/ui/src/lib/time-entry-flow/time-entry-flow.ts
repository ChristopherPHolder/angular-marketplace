import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  TIME_ENTRY_STATUSES,
  TimeEntry,
  nextTimeEntryStatuses,
} from '@marketplace/entities/time-entry/model';

/** Every status one time entry can have, where it is now and what may come next. */
@Component({
  selector: 'entity-time-entry-flow',
  imports: [TextPipe],
  templateUrl: './time-entry-flow.html',
  styleUrl: './time-entry-flow.scss',
})
export class TimeEntryFlow {
  readonly timeEntry = input.required<TimeEntry>();

  protected readonly looking = linkedSignal(() => this.timeEntry().status);
  protected readonly steps = computed(() => {
    const next = nextTimeEntryStatuses(this.timeEntry());
    return TIME_ENTRY_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.timeEntry().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextTimeEntryStatuses({
      ...this.timeEntry(),
      status: this.looking(),
    });
    return TIME_ENTRY_STATUSES.filter(({ value }) => next.includes(value));
  });
}
