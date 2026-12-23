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
  LIVE_SHOW_STATUSES,
  LiveShow,
  nextLiveShowStatuses,
} from '@marketplace/entities/live-show/model';

import { LiveShowLabel } from '../live-show-label/live-show-label';
import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** Tick several live shows to take them out as a table or move them on together. */
@Component({
  selector: 'entity-live-show-bulk',
  imports: [LiveShowLabel, LiveShowTitlePipe, NumberPipe, TextPipe],
  templateUrl: './live-show-bulk.html',
  styleUrl: './live-show-bulk.scss',
})
export class LiveShowBulk {
  readonly liveShows = input.required<readonly LiveShow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: LiveShow['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.liveShows().filter(({ id }) => this.chosen().has(id));
    return LIVE_SHOW_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextLiveShowStatuses(one).includes(value)),
    );
  });

  protected move(status: LiveShow['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.liveShows().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'minutes',
      'startsAt',
      'chat',
      'viewers',
      'title',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.liveShows()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
