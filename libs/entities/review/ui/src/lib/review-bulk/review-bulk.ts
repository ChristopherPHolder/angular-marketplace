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
  REVIEW_STATUSES,
  Review,
  nextReviewStatuses,
} from '@marketplace/entities/review/model';

import { ReviewLabel } from '../review-label/review-label';
import { ReviewTitlePipe } from '../review-title-pipe';

/** Tick several reviews to take them out as a table or move them on together. */
@Component({
  selector: 'entity-review-bulk',
  imports: [NumberPipe, ReviewLabel, ReviewTitlePipe, TextPipe],
  templateUrl: './review-bulk.html',
  styleUrl: './review-bulk.scss',
})
export class ReviewBulk {
  readonly reviews = input.required<readonly Review[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Review['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.reviews().filter(({ id }) => this.chosen().has(id));
    return REVIEW_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextReviewStatuses(one).includes(value)),
    );
  });

  protected move(status: Review['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.reviews().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'helpful',
      'writtenAt',
      'rating',
      'verified',
      'title',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.reviews()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
