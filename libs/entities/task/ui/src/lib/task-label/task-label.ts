import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  TASK_STATUSES,
  Task,
  taskOption,
} from '@marketplace/entities/task/model';

/** Where it stands, in a word and a color: open, in progress, waiting, done, cancelled. */
@Component({
  selector: 'entity-task-label',
  imports: [Badge, TextPipe],
  templateUrl: './task-label.html',
  styleUrl: './task-label.scss',
})
export class TaskLabel {
  readonly task = input.required<Task>();

  protected readonly status = computed(() =>
    taskOption(TASK_STATUSES, this.task().status),
  );
}
