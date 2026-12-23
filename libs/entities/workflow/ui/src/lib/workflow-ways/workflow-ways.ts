import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Workflow } from '@marketplace/entities/workflow/model';

import { WorkflowBoard } from '../workflow-board/workflow-board';
import { WorkflowMonth } from '../workflow-month/workflow-month';
import { WorkflowTimeline } from '../workflow-timeline/workflow-timeline';
import { WorkflowComparison } from '../workflow-comparison/workflow-comparison';
import { WorkflowBreakdown } from '../workflow-breakdown/workflow-breakdown';
import { WorkflowFigures } from '../workflow-figures/workflow-figures';
import { WorkflowListSheet } from '../workflow-list-sheet/workflow-list-sheet';
import { WorkflowBulk } from '../workflow-bulk/workflow-bulk';

/** The workflows of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-workflow-ways',
  imports: [
    TextPipe,
    WorkflowBoard,
    WorkflowBreakdown,
    WorkflowBulk,
    WorkflowComparison,
    WorkflowFigures,
    WorkflowListSheet,
    WorkflowMonth,
    WorkflowTimeline,
  ],
  templateUrl: './workflow-ways.html',
  styleUrl: './workflow-ways.scss',
})
export class WorkflowWays {
  readonly workflows = input.required<readonly Workflow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Workflow['status'];
  }>();

  protected readonly way = signal('list');
}
