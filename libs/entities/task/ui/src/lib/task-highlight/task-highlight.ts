import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Progress } from '@marketplace/design-system/progress';
import { Task, taskProgress } from '@marketplace/entities/task/model';

/** What people look for in a task. Every larger view has it in it. */
@Component({
  selector: 'entity-task-highlight',
  imports: [Icon, Progress, TextPipe],
  templateUrl: './task-highlight.html',
  styleUrl: './task-highlight.scss',
})
export class TaskHighlight {
  readonly task = input.required<Task>();

  protected readonly progress = computed(() => taskProgress(this.task()));
}
