import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Task } from '@marketplace/entities/task/model';

import { TaskTitlePipe } from '../task-title-pipe';

/** What happened to one task and what is still ahead, from its dates. */
@Component({
  selector: 'entity-task-activity',
  imports: [DatePipe, NumberPipe, TaskTitlePipe, TextPipe],
  templateUrl: './task-activity.html',
  styleUrl: './task-activity.scss',
})
export class TaskActivity {
  readonly task = input.required<Task>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Due', at: this.task().dueAt },
      { label: 'Handed out', at: this.task().createdAt },
      { label: 'Finished', at: this.task().finishedAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
