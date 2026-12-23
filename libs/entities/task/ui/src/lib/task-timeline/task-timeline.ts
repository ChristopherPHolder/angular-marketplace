import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  Task,
} from '@marketplace/entities/task/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TaskTitlePipe } from '../task-title-pipe';

/** Tasks in the order of due, month by month. */
@Component({
  selector: 'entity-task-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, TaskTitlePipe, TextPipe],
  templateUrl: './task-timeline.html',
  styleUrl: './task-timeline.scss',
})
export class TaskTimeline {
  readonly tasks = input.required<readonly Task[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.tasks()
      .filter((one) => one.dueAt)
      .sort((a, b) => (a.dueAt ?? '').localeCompare(b.dueAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Task[]>();
    for (const one of dated) {
      const month = (one.dueAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TASK_KIND_OPTIONS = TASK_KIND_OPTIONS;
  protected readonly TASK_PRIORITY_OPTIONS = TASK_PRIORITY_OPTIONS;
  protected readonly TASK_ABOUT_KIND_OPTIONS = TASK_ABOUT_KIND_OPTIONS;
}
