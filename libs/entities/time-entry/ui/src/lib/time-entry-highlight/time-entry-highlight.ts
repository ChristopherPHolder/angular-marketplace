import { Component, computed, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';

import { TimeEntry, workedHours } from '@marketplace/entities/time-entry/model';

/** What people look for in a time entry. Every larger view has it in it. */
@Component({
  selector: 'entity-time-entry-highlight',
  imports: [NumberPipe],
  templateUrl: './time-entry-highlight.html',
  styleUrl: './time-entry-highlight.scss',
})
export class TimeEntryHighlight {
  readonly timeEntry = input.required<TimeEntry>();

  protected readonly hours = computed(() => workedHours(this.timeEntry()));
}
