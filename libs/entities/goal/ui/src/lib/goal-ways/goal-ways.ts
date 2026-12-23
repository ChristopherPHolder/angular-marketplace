import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Goal } from '@marketplace/entities/goal/model';

import { GoalBoard } from '../goal-board/goal-board';
import { GoalMonth } from '../goal-month/goal-month';
import { GoalTimeline } from '../goal-timeline/goal-timeline';
import { GoalComparison } from '../goal-comparison/goal-comparison';
import { GoalBreakdown } from '../goal-breakdown/goal-breakdown';
import { GoalFigures } from '../goal-figures/goal-figures';
import { GoalListSheet } from '../goal-list-sheet/goal-list-sheet';
import { GoalBulk } from '../goal-bulk/goal-bulk';

/** The goals of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-goal-ways',
  imports: [
    GoalBoard,
    GoalBreakdown,
    GoalBulk,
    GoalComparison,
    GoalFigures,
    GoalListSheet,
    GoalMonth,
    GoalTimeline,
    TextPipe,
  ],
  templateUrl: './goal-ways.html',
  styleUrl: './goal-ways.scss',
})
export class GoalWays {
  readonly goals = input.required<readonly Goal[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Goal['status'];
  }>();

  protected readonly way = signal('list');
}
