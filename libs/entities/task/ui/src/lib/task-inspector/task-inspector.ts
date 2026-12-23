import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Task } from '@marketplace/entities/task/model';

import { TaskDetailPanel } from '../task-detail-panel/task-detail-panel';
import { TaskPrintSheet } from '../task-print-sheet/task-print-sheet';
import { TaskQuickEdit } from '../task-quick-edit/task-quick-edit';
import { TaskActivity } from '../task-activity/task-activity';
import { TaskFlow } from '../task-flow/task-flow';

/** More ways to look at one task. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-task-inspector',
  imports: [
    TaskActivity,
    TaskDetailPanel,
    TaskFlow,
    TaskPrintSheet,
    TaskQuickEdit,
    TextPipe,
  ],
  templateUrl: './task-inspector.html',
  styleUrl: './task-inspector.scss',
})
export class TaskInspector {
  readonly task = input.required<Task>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Task>>();

  protected readonly way = signal('');
}
