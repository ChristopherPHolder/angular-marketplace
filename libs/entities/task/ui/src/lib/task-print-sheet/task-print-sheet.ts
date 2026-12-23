import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  Task,
} from '@marketplace/entities/task/model';

import { TaskLabel } from '../task-label/task-label';
import { TaskTitlePipe } from '../task-title-pipe';

/** One task on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-task-print-sheet',
  imports: [DatePipe, TaskLabel, TaskTitlePipe, TextPipe],
  templateUrl: './task-print-sheet.html',
  styleUrl: './task-print-sheet.scss',
})
export class TaskPrintSheet {
  readonly task = input.required<Task>();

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
