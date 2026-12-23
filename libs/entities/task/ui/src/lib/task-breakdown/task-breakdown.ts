import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  TASK_STATUSES,
  Task,
} from '@marketplace/entities/task/model';

/** How many tasks there are of each kind. */
@Component({
  selector: 'entity-task-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './task-breakdown.html',
  styleUrl: './task-breakdown.scss',
})
export class TaskBreakdown {
  readonly tasks = input.required<readonly Task[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind' | 'priority' | 'aboutKind'>(
    'status',
  );
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? TASK_STATUSES
        : by === 'kind'
          ? TASK_KIND_OPTIONS
          : by === 'priority'
            ? TASK_PRIORITY_OPTIONS
            : TASK_ABOUT_KIND_OPTIONS;
    const all = this.tasks();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
