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
  COVER_STATUSES,
  Cover,
  nextCoverStatuses,
} from '@marketplace/entities/cover/model';

import { CoverLabel } from '../cover-label/cover-label';
import { CoverTitlePipe } from '../cover-title-pipe';

/** Tick several covers to take them out as a table or move them on together. */
@Component({
  selector: 'entity-cover-bulk',
  imports: [CoverLabel, CoverTitlePipe, NumberPipe, TextPipe],
  templateUrl: './cover-bulk.html',
  styleUrl: './cover-bulk.scss',
})
export class CoverBulk {
  readonly covers = input.required<readonly Cover[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Cover['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.covers().filter(({ id }) => this.chosen().has(id));
    return COVER_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextCoverStatuses(one).includes(value)),
    );
  });

  protected move(status: Cover['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.covers().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'premium',
      'startsAt',
      'insured',
      'excess',
      'endsAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.covers()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
