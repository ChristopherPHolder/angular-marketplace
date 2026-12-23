import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Plan } from '@marketplace/entities/plan/model';

import { PlanDetailPanel } from '../plan-detail-panel/plan-detail-panel';
import { PlanPrintSheet } from '../plan-print-sheet/plan-print-sheet';
import { PlanQuickEdit } from '../plan-quick-edit/plan-quick-edit';
import { PlanFlow } from '../plan-flow/plan-flow';

/** More ways to look at one plan. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-plan-inspector',
  imports: [PlanDetailPanel, PlanFlow, PlanPrintSheet, PlanQuickEdit, TextPipe],
  templateUrl: './plan-inspector.html',
  styleUrl: './plan-inspector.scss',
})
export class PlanInspector {
  readonly plan = input.required<Plan>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Plan>>();

  protected readonly way = signal('');
}
