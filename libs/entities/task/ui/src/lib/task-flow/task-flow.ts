import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  TASK_STATUSES,
  Task,
  nextTaskStatuses,
} from '@marketplace/entities/task/model';

/** Every status one task can have, where it is now and what may come next. */
@Component({
  selector: 'entity-task-flow',
  imports: [TextPipe],
  templateUrl: './task-flow.html',
  styleUrl: './task-flow.scss',
})
export class TaskFlow {
  readonly task = input.required<Task>();

  protected readonly looking = linkedSignal(() => this.task().status);
  protected readonly steps = computed(() => {
    const next = nextTaskStatuses(this.task());
    return TASK_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.task().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextTaskStatuses({ ...this.task(), status: this.looking() });
    return TASK_STATUSES.filter(({ value }) => next.includes(value));
  });
}
