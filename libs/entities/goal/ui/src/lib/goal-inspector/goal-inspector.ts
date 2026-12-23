import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Goal } from '@marketplace/entities/goal/model';

import { GoalDetailPanel } from '../goal-detail-panel/goal-detail-panel';
import { GoalPrintSheet } from '../goal-print-sheet/goal-print-sheet';
import { GoalQuickEdit } from '../goal-quick-edit/goal-quick-edit';
import { GoalActivity } from '../goal-activity/goal-activity';
import { GoalFlow } from '../goal-flow/goal-flow';

/** More ways to look at one goal. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-goal-inspector',
  imports: [
    GoalActivity,
    GoalDetailPanel,
    GoalFlow,
    GoalPrintSheet,
    GoalQuickEdit,
    TextPipe,
  ],
  templateUrl: './goal-inspector.html',
  styleUrl: './goal-inspector.scss',
})
export class GoalInspector {
  readonly goal = input.required<Goal>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Goal>>();

  protected readonly way = signal('');
}
