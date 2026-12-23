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
  TIME_ENTRY_STATUSES,
  TimeEntry,
  nextTimeEntryStatuses,
} from '@marketplace/entities/time-entry/model';

import { TimeEntryLabel } from '../time-entry-label/time-entry-label';
import { TimeEntryTitlePipe } from '../time-entry-title-pipe';

/** Tick several time entries to take them out as a table or move them on together. */
@Component({
  selector: 'entity-time-entry-bulk',
  imports: [NumberPipe, TextPipe, TimeEntryLabel, TimeEntryTitlePipe],
  templateUrl: './time-entry-bulk.html',
  styleUrl: './time-entry-bulk.scss',
})
export class TimeEntryBulk {
  readonly timeEntries = input.required<readonly TimeEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: TimeEntry['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.timeEntries().filter(({ id }) => this.chosen().has(id));
    return TIME_ENTRY_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextTimeEntryStatuses(one).includes(value)),
    );
  });

  protected move(status: TimeEntry['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.timeEntries().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'source',
      'breakMinutes',
      'startedAt',
      'endedAt',
      'work',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.timeEntries()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
