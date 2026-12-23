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
  RELEASE_STATUSES,
  Release,
  nextReleaseStatuses,
} from '@marketplace/entities/release/model';

import { ReleaseLabel } from '../release-label/release-label';
import { ReleaseTitlePipe } from '../release-title-pipe';

/** Tick several releases to take them out as a table or move them on together. */
@Component({
  selector: 'entity-release-bulk',
  imports: [NumberPipe, ReleaseLabel, ReleaseTitlePipe, TextPipe],
  templateUrl: './release-bulk.html',
  styleUrl: './release-bulk.scss',
})
export class ReleaseBulk {
  readonly releases = input.required<readonly Release[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Release['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.releases().filter(({ id }) => this.chosen().has(id));
    return RELEASE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextReleaseStatuses(one).includes(value)),
    );
  });

  protected move(status: Release['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.releases().map(({ id }) => id)));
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
      'changes',
      'plannedAt',
      'rolledOut',
      'name',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.releases()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
