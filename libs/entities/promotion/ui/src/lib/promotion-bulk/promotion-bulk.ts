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
  PROMOTION_STATUSES,
  Promotion,
  nextPromotionStatuses,
} from '@marketplace/entities/promotion/model';

import { PromotionLabel } from '../promotion-label/promotion-label';
import { PromotionTitlePipe } from '../promotion-title-pipe';

/** Tick several promotions to take them out as a table or move them on together. */
@Component({
  selector: 'entity-promotion-bulk',
  imports: [NumberPipe, PromotionLabel, PromotionTitlePipe, TextPipe],
  templateUrl: './promotion-bulk.html',
  styleUrl: './promotion-bulk.scss',
})
export class PromotionBulk {
  readonly promotions = input.required<readonly Promotion[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Promotion['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.promotions().filter(({ id }) => this.chosen().has(id));
    return PROMOTION_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextPromotionStatuses(one).includes(value)),
    );
  });

  protected move(status: Promotion['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.promotions().map(({ id }) => id)));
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
      'amount',
      'startsAt',
      'percentage',
      'minimum',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.promotions()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
