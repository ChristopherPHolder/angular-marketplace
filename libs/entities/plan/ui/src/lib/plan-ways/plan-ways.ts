import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Plan } from '@marketplace/entities/plan/model';

import { PlanBoard } from '../plan-board/plan-board';
import { PlanComparison } from '../plan-comparison/plan-comparison';
import { PlanBreakdown } from '../plan-breakdown/plan-breakdown';
import { PlanFigures } from '../plan-figures/plan-figures';
import { PlanListSheet } from '../plan-list-sheet/plan-list-sheet';
import { PlanBulk } from '../plan-bulk/plan-bulk';

/** The plans of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-plan-ways',
  imports: [
    PlanBoard,
    PlanBreakdown,
    PlanBulk,
    PlanComparison,
    PlanFigures,
    PlanListSheet,
    TextPipe,
  ],
  templateUrl: './plan-ways.html',
  styleUrl: './plan-ways.scss',
})
export class PlanWays {
  readonly plans = input.required<readonly Plan[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Plan['status'];
  }>();

  protected readonly way = signal('list');
}
