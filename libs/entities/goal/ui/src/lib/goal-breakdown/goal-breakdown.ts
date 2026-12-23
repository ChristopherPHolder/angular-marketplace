import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { GOAL_STATUSES, Goal } from '@marketplace/entities/goal/model';

/** How many goals there are of each kind and what they add up to. */
@Component({
  selector: 'entity-goal-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './goal-breakdown.html',
  styleUrl: './goal-breakdown.scss',
})
export class GoalBreakdown {
  readonly goals = input.required<readonly Goal[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] = GOAL_STATUSES;
    const all = this.goals();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.target ?? 0), 0),
      };
    });
  });
}
