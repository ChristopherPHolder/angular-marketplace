import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Goal } from '@marketplace/entities/goal/model';

import { GoalTitlePipe } from '../goal-title-pipe';

/** All goals as one table for paper, with sums below. */
@Component({
  selector: 'entity-goal-list-sheet',
  imports: [DatePipe, GoalTitlePipe, NumberPipe, TextPipe],
  templateUrl: './goal-list-sheet.html',
  styleUrl: './goal-list-sheet.scss',
})
export class GoalListSheet {
  readonly goals = input.required<readonly Goal[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.goals();
    return {
      target: all.reduce((total, one) => total + (one.target ?? 0), 0),
      current: all.reduce((total, one) => total + (one.current ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
