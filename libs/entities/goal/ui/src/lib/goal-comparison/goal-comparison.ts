import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Goal } from '@marketplace/entities/goal/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GoalTitlePipe } from '../goal-title-pipe';

/** Up to four goals next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-goal-comparison',
  imports: [DatePipe, GoalTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './goal-comparison.html',
  styleUrl: './goal-comparison.scss',
})
export class GoalComparison {
  readonly goals = input.required<readonly Goal[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.goals()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.goals().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    target: [...this.compared()].sort(
      (a, b) => (b.target ?? 0) - (a.target ?? 0),
    )[0]?.id,
    current: [...this.compared()].sort(
      (a, b) => (b.current ?? 0) - (a.current ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Goal): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
