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
  RATE_CARD_STATUSES,
  RateCard,
  nextRateCardStatuses,
} from '@marketplace/entities/rate-card/model';

import { RateCardLabel } from '../rate-card-label/rate-card-label';
import { RateCardTitlePipe } from '../rate-card-title-pipe';

/** Tick several rate cards to take them out as a table or move them on together. */
@Component({
  selector: 'entity-rate-card-bulk',
  imports: [NumberPipe, RateCardLabel, RateCardTitlePipe, TextPipe],
  templateUrl: './rate-card-bulk.html',
  styleUrl: './rate-card-bulk.scss',
})
export class RateCardBulk {
  readonly rateCards = input.required<readonly RateCard[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: RateCard['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.rateCards().filter(({ id }) => this.chosen().has(id));
    return RATE_CARD_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextRateCardStatuses(one).includes(value)),
    );
  });

  protected move(status: RateCard['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.rateCards().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'zone',
      'base',
      'validFrom',
      'perKilo',
      'leadDays',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.rateCards()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
