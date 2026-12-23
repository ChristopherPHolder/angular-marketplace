import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  TASK_STATUSES,
  Task,
} from '@marketplace/entities/task/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TaskTitlePipe } from '../task-title-pipe';

/** Tasks in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-task-board',
  imports: [DatePipe, MarketLink, NumberPipe, TaskTitlePipe, TextPipe],
  templateUrl: './task-board.html',
  styleUrl: './task-board.scss',
})
export class TaskBoard {
  readonly tasks = input.required<readonly Task[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    TASK_STATUSES.map((status) => {
      const all = this.tasks().filter((one) => one.status === status.value);
      return { status, all };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TASK_KIND_OPTIONS = TASK_KIND_OPTIONS;
  protected readonly TASK_PRIORITY_OPTIONS = TASK_PRIORITY_OPTIONS;
}
