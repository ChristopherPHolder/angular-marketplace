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
  SUBSCRIPTION_STATUSES,
  Subscription,
  nextSubscriptionStatuses,
} from '@marketplace/entities/subscription/model';

import { SubscriptionLabel } from '../subscription-label/subscription-label';
import { SubscriptionTitlePipe } from '../subscription-title-pipe';

/** Tick several subscriptions to take them out as a table or move them on together. */
@Component({
  selector: 'entity-subscription-bulk',
  imports: [NumberPipe, SubscriptionLabel, SubscriptionTitlePipe, TextPipe],
  templateUrl: './subscription-bulk.html',
  styleUrl: './subscription-bulk.scss',
})
export class SubscriptionBulk {
  readonly subscriptions = input.required<readonly Subscription[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Subscription['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.subscriptions().filter(({ id }) =>
      this.chosen().has(id),
    );
    return SUBSCRIPTION_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextSubscriptionStatuses(one).includes(value)),
    );
  });

  protected move(status: Subscription['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.subscriptions().map(({ id }) => id)));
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
      'nextAt',
      'quantity',
      'startedAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.subscriptions()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
