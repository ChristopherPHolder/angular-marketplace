import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Goal } from '@marketplace/entities/goal/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GoalTitlePipe } from '../goal-title-pipe';

/** Goals in the order of until, month by month. */
@Component({
  selector: 'entity-goal-timeline',
  imports: [DatePipe, GoalTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './goal-timeline.html',
  styleUrl: './goal-timeline.scss',
})
export class GoalTimeline {
  readonly goals = input.required<readonly Goal[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.goals()
      .filter((one) => one.dueAt)
      .sort((a, b) => (a.dueAt ?? '').localeCompare(b.dueAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Goal[]>();
    for (const one of dated) {
      const month = (one.dueAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
