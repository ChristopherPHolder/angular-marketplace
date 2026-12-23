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
  VENUE_STATUSES,
  Venue,
  nextVenueStatuses,
} from '@marketplace/entities/venue/model';

import { VenueLabel } from '../venue-label/venue-label';
import { VenueTitlePipe } from '../venue-title-pipe';

/** Tick several halls to take them out as a table or move them on together. */
@Component({
  selector: 'entity-venue-bulk',
  imports: [NumberPipe, TextPipe, VenueLabel, VenueTitlePipe],
  templateUrl: './venue-bulk.html',
  styleUrl: './venue-bulk.scss',
})
export class VenueBulk {
  readonly venues = input.required<readonly Venue[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Venue['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.venues().filter(({ id }) => this.chosen().has(id));
    return VENUE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextVenueStatuses(one).includes(value)),
    );
  });

  protected move(status: Venue['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.venues().map(({ id }) => id)));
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
      'capacity',
      'updatedAt',
      'name',
      'city',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.venues()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
