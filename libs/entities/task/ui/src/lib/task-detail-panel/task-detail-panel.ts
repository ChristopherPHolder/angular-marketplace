import { Component, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  TASK_ABOUT_KIND_OPTIONS,
  TASK_KIND_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  Task,
} from '@marketplace/entities/task/model';

import { TaskTitlePipe } from '../task-title-pipe';

/** Everything about one task beside a list, in groups that fold. */
@Component({
  selector: 'entity-task-detail-panel',
  imports: [DatePipe, TaskTitlePipe, TextPipe],
  templateUrl: './task-detail-panel.html',
  styleUrl: './task-detail-panel.scss',
})
export class TaskDetailPanel {
  readonly task = input.required<Task>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TASK_KIND_OPTIONS = TASK_KIND_OPTIONS;
  protected readonly TASK_PRIORITY_OPTIONS = TASK_PRIORITY_OPTIONS;
  protected readonly TASK_ABOUT_KIND_OPTIONS = TASK_ABOUT_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.task().id);
    this.copied.set(true);
  }
}
