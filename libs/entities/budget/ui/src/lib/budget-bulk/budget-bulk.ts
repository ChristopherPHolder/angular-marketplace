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
  BUDGET_STATUSES,
  Budget,
  nextBudgetStatuses,
} from '@marketplace/entities/budget/model';

import { BudgetLabel } from '../budget-label/budget-label';
import { BudgetTitlePipe } from '../budget-title-pipe';

/** Tick several budgets to take them out as a table or move them on together. */
@Component({
  selector: 'entity-budget-bulk',
  imports: [BudgetLabel, BudgetTitlePipe, NumberPipe, TextPipe],
  templateUrl: './budget-bulk.html',
  styleUrl: './budget-bulk.scss',
})
export class BudgetBulk {
  readonly budgets = input.required<readonly Budget[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Budget['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.budgets().filter(({ id }) => this.chosen().has(id));
    return BUDGET_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextBudgetStatuses(one).includes(value)),
    );
  });

  protected move(status: Budget['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.budgets().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'period',
      'amount',
      'startsAt',
      'spent',
      'warnAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.budgets()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
