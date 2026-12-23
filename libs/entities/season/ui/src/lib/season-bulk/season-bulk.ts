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
  SEASON_STATUSES,
  Season,
  nextSeasonStatuses,
} from '@marketplace/entities/season/model';

import { SeasonLabel } from '../season-label/season-label';
import { SeasonTitlePipe } from '../season-title-pipe';

/** Tick several season tickets to take them out as a table or move them on together. */
@Component({
  selector: 'entity-season-bulk',
  imports: [NumberPipe, SeasonLabel, SeasonTitlePipe, TextPipe],
  templateUrl: './season-bulk.html',
  styleUrl: './season-bulk.scss',
})
export class SeasonBulk {
  readonly seasons = input.required<readonly Season[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Season['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.seasons().filter(({ id }) => this.chosen().has(id));
    return SEASON_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextSeasonStatuses(one).includes(value)),
    );
  });

  protected move(status: Season['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.seasons().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'atMost',
      'startsAt',
      'discount',
      'sold',
      'endsAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.seasons()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
