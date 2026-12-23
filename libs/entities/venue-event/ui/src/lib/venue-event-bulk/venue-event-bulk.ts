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
  VENUE_EVENT_STATUSES,
  VenueEvent,
  nextVenueEventStatuses,
} from '@marketplace/entities/venue-event/model';

import { VenueEventLabel } from '../venue-event-label/venue-event-label';
import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** Tick several events to take them out as a table or move them on together. */
@Component({
  selector: 'entity-venue-event-bulk',
  imports: [NumberPipe, TextPipe, VenueEventLabel, VenueEventTitlePipe],
  templateUrl: './venue-event-bulk.html',
  styleUrl: './venue-event-bulk.scss',
})
export class VenueEventBulk {
  readonly venueEvents = input.required<readonly VenueEvent[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: VenueEvent['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.venueEvents().filter(({ id }) => this.chosen().has(id));
    return VENUE_EVENT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextVenueEventStatuses(one).includes(value)),
    );
  });

  protected move(status: VenueEvent['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.venueEvents().map(({ id }) => id)));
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
      'revenue',
      'doorsAt',
      'startsAt',
      'endsAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.venueEvents()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
