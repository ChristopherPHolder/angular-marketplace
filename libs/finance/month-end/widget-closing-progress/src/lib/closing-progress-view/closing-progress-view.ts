import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Moment, Moments, StatusWay } from '@marketplace/core/processes/ui';
import {
  TASK_STATUSES,
  Task,
  TaskStatus,
} from '@marketplace/entities/task/model';
import { TaskTitlePipe } from '@marketplace/entities/task/ui';

/** What happens now, in words. */
const NEXT: Readonly<Partial<Record<TaskStatus, string>>> = {
  doing: 'Finish it before the month is closed.',
};

/** Every state on its way, when it got there, and what happens next. */
@Component({
  selector: 'finance-closing-progress-view',
  imports: [Moments, StatusWay, TaskTitlePipe, TextPipe],
  template: `<div class="head">
      <strong>{{ one() | taskTitle }}</strong>
    </div>
    <core-status-way
      [status]="one().status"
      [statuses]="statuses"
      [way]="way"
    />
    @if (next(); as words) {
      <p>{{ words | text }}</p>
    }
    <core-moments [moments]="moments()" />`,
  styles: `
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 3);
    }
    p {
      margin-block: calc(var(--space) * 3);
    }
  `,
})
export class ClosingProgressView {
  readonly one = input.required<Task>();

  protected readonly statuses = TASK_STATUSES;
  protected readonly way: readonly TaskStatus[] = [
    'open',
    'doing',
    'waiting',
    'cancelled',
  ];
  protected readonly next = computed(() => NEXT[this.one().status]);
  protected readonly moments = computed((): readonly Moment[] => [
    { label: 'Handed out', at: this.one().createdAt },
    { label: 'Due', at: this.one().dueAt },
  ]);
}
