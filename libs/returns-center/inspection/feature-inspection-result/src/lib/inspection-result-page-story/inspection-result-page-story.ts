import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  TASK_STATUSES,
  Task,
  TaskStatus,
} from '@marketplace/entities/task/model';

const WAY: readonly TaskStatus[] = ['open', 'doing', 'waiting'];

/** What there is to know about this task. */
@Component({
  selector: 'returns-center-inspection-result-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="task().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (task().note; as note) {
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
export class InspectionResultPageStory {
  readonly task = input.required<Task>();

  protected readonly statuses = TASK_STATUSES;
  protected readonly way = WAY;
}
