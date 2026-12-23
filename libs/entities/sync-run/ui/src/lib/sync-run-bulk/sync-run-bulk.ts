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
  SYNC_RUN_STATUSES,
  SyncRun,
  nextSyncRunStatuses,
} from '@marketplace/entities/sync-run/model';

import { SyncRunLabel } from '../sync-run-label/sync-run-label';
import { SyncRunTitlePipe } from '../sync-run-title-pipe';

/** Tick several sync runs to take them out as a table or move them on together. */
@Component({
  selector: 'entity-sync-run-bulk',
  imports: [NumberPipe, SyncRunLabel, SyncRunTitlePipe, TextPipe],
  templateUrl: './sync-run-bulk.html',
  styleUrl: './sync-run-bulk.scss',
})
export class SyncRunBulk {
  readonly syncRuns = input.required<readonly SyncRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: SyncRun['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.syncRuns().filter(({ id }) => this.chosen().has(id));
    return SYNC_RUN_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextSyncRunStatuses(one).includes(value)),
    );
  });

  protected move(status: SyncRun['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.syncRuns().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'direction',
      'read',
      'startedAt',
      'finishedAt',
      'changed',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.syncRuns()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
