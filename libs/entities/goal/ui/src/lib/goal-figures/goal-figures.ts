import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Goal } from '@marketplace/entities/goal/model';

/** The numbers of all goals together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-goal-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './goal-figures.html',
  styleUrl: './goal-figures.scss',
})
export class GoalFigures {
  readonly goals = input.required<readonly Goal[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly target = computed(() =>
    this.figure(
      this.goals().map((one) => one.target),
      undefined,
    ),
  );
  protected readonly current = computed(() =>
    this.figure(
      this.goals().map((one) => one.current),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency,
    };
  }
}
