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
  SEGMENT_STATUSES,
  Segment,
  nextSegmentStatuses,
} from '@marketplace/entities/segment/model';

import { SegmentLabel } from '../segment-label/segment-label';
import { SegmentTitlePipe } from '../segment-title-pipe';

/** Tick several segments to take them out as a table or move them on together. */
@Component({
  selector: 'entity-segment-bulk',
  imports: [NumberPipe, SegmentLabel, SegmentTitlePipe, TextPipe],
  templateUrl: './segment-bulk.html',
  styleUrl: './segment-bulk.scss',
})
export class SegmentBulk {
  readonly segments = input.required<readonly Segment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Segment['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.segments().filter(({ id }) => this.chosen().has(id));
    return SEGMENT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextSegmentStatuses(one).includes(value)),
    );
  });

  protected move(status: Segment['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.segments().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'match',
      'size',
      'updatedAt',
      'sizeBefore',
      'name',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.segments()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
