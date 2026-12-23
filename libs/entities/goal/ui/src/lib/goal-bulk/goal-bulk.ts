import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  GOAL_STATUSES,
  Goal,
  nextGoalStatuses,
} from '@marketplace/entities/goal/model';

import { GoalLabel } from '../goal-label/goal-label';
import { GoalTitlePipe } from '../goal-title-pipe';

/** Tick several goals to take them out as a table or move them on together. */
@Component({
  selector: 'entity-goal-bulk',
  imports: [GoalLabel, GoalTitlePipe, NumberPipe, TextPipe],
  templateUrl: './goal-bulk.html',
  styleUrl: './goal-bulk.scss',
})
export class GoalBulk {
  readonly goals = input.required<readonly Goal[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Goal['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.goals().filter(({ id }) => this.chosen().has(id));
    return GOAL_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextGoalStatuses(one).includes(value)),
    );
  });

  protected move(status: Goal['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.goals().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'target',
      'dueAt',
      'current',
      'title',
      'measure',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.goals()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
