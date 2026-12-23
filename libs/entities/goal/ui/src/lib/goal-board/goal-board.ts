import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { GOAL_STATUSES, Goal } from '@marketplace/entities/goal/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GoalTitlePipe } from '../goal-title-pipe';

/** Goals in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-goal-board',
  imports: [DatePipe, GoalTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './goal-board.html',
  styleUrl: './goal-board.scss',
})
export class GoalBoard {
  readonly goals = input.required<readonly Goal[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    GOAL_STATUSES.map((status) => {
      const all = this.goals().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.target ?? 0), 0),
      };
    }),
  );
}
