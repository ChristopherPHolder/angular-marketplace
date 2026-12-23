import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Goal } from '@marketplace/entities/goal/model';

import { GoalTitlePipe } from '../goal-title-pipe';

/** What happened to one goal and what is still ahead, from its dates. */
@Component({
  selector: 'entity-goal-activity',
  imports: [DatePipe, GoalTitlePipe, NumberPipe, TextPipe],
  templateUrl: './goal-activity.html',
  styleUrl: './goal-activity.scss',
})
export class GoalActivity {
  readonly goal = input.required<Goal>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Until', at: this.goal().dueAt }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
