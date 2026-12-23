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
  REWARD_STATUSES,
  Reward,
  nextRewardStatuses,
} from '@marketplace/entities/reward/model';

import { RewardLabel } from '../reward-label/reward-label';
import { RewardTitlePipe } from '../reward-title-pipe';

/** Tick several rewards to take them out as a table or move them on together. */
@Component({
  selector: 'entity-reward-bulk',
  imports: [NumberPipe, RewardLabel, RewardTitlePipe, TextPipe],
  templateUrl: './reward-bulk.html',
  styleUrl: './reward-bulk.scss',
})
export class RewardBulk {
  readonly rewards = input.required<readonly Reward[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Reward['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.rewards().filter(({ id }) => this.chosen().has(id));
    return REWARD_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextRewardStatuses(one).includes(value)),
    );
  });

  protected move(status: Reward['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.rewards().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'kind',
      'points',
      'endsAt',
      'stock',
      'redeemed',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.rewards()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
