import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  TIME_ENTRY_STATUSES,
  TimeEntry,
  TimeEntryStatus,
} from '@marketplace/entities/time-entry/model';

const WAY: readonly TimeEntryStatus[] = ['running', 'recorded', 'approved'];

/** What there is to know about this time entry. */
@Component({
  selector: 'projects-hour-record-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="timeEntry().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (timeEntry().note; as note) {
      <section>
        <h2>{{ 'Note' | text }}</h2>
        <p>{{ note }}</p>
      </section>
    } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class HourRecordPageStory {
  readonly timeEntry = input.required<TimeEntry>();

  protected readonly statuses = TIME_ENTRY_STATUSES;
  protected readonly way = WAY;
}
