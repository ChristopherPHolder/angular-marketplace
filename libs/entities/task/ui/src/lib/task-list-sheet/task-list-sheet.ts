import { Component, input } from '@angular/core';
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

import { TaskTitlePipe } from '../task-title-pipe';

/** All tasks as one table for paper, with sums below. */
@Component({
  selector: 'entity-task-list-sheet',
  imports: [DatePipe, NumberPipe, TaskTitlePipe, TextPipe],
  templateUrl: './task-list-sheet.html',
  styleUrl: './task-list-sheet.scss',
})
export class TaskListSheet {
  readonly tasks = input.required<readonly Task[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TASK_KIND_OPTIONS = TASK_KIND_OPTIONS;
  protected readonly TASK_PRIORITY_OPTIONS = TASK_PRIORITY_OPTIONS;
  protected readonly TASK_ABOUT_KIND_OPTIONS = TASK_ABOUT_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
