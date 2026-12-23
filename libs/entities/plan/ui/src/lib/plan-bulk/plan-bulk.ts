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
  PLAN_STATUSES,
  Plan,
  nextPlanStatuses,
} from '@marketplace/entities/plan/model';

import { PlanLabel } from '../plan-label/plan-label';
import { PlanTitlePipe } from '../plan-title-pipe';

/** Tick several plans to take them out as a table or move them on together. */
@Component({
  selector: 'entity-plan-bulk',
  imports: [NumberPipe, PlanLabel, PlanTitlePipe, TextPipe],
  templateUrl: './plan-bulk.html',
  styleUrl: './plan-bulk.scss',
})
export class PlanBulk {
  readonly plans = input.required<readonly Plan[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Plan['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.plans().filter(({ id }) => this.chosen().has(id));
    return PLAN_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextPlanStatuses(one).includes(value)),
    );
  });

  protected move(status: Plan['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.plans().map(({ id }) => id)));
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
      'price',
      'trialDays',
      'subscribers',
      'name',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.plans()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
