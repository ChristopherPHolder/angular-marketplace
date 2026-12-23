import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Task } from '@marketplace/entities/task/model';

import { TaskBoard } from '../task-board/task-board';
import { TaskMonth } from '../task-month/task-month';
import { TaskTimeline } from '../task-timeline/task-timeline';
import { TaskComparison } from '../task-comparison/task-comparison';
import { TaskBreakdown } from '../task-breakdown/task-breakdown';
import { TaskListSheet } from '../task-list-sheet/task-list-sheet';
import { TaskBulk } from '../task-bulk/task-bulk';

/** The tasks of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-task-ways',
  imports: [
    TaskBoard,
    TaskBreakdown,
    TaskBulk,
    TaskComparison,
    TaskListSheet,
    TaskMonth,
    TaskTimeline,
    TextPipe,
  ],
  templateUrl: './task-ways.html',
  styleUrl: './task-ways.scss',
})
export class TaskWays {
  readonly tasks = input.required<readonly Task[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Task['status'];
  }>();

  protected readonly way = signal('list');
}
