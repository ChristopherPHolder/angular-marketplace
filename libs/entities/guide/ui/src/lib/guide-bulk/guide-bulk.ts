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
  GUIDE_STATUSES,
  Guide,
  nextGuideStatuses,
} from '@marketplace/entities/guide/model';

import { GuideLabel } from '../guide-label/guide-label';
import { GuideTitlePipe } from '../guide-title-pipe';

/** Tick several guides to take them out as a table or move them on together. */
@Component({
  selector: 'entity-guide-bulk',
  imports: [GuideLabel, GuideTitlePipe, NumberPipe, TextPipe],
  templateUrl: './guide-bulk.html',
  styleUrl: './guide-bulk.scss',
})
export class GuideBulk {
  readonly guides = input.required<readonly Guide[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Guide['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.guides().filter(({ id }) => this.chosen().has(id));
    return GUIDE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextGuideStatuses(one).includes(value)),
    );
  });

  protected move(status: Guide['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.guides().map(({ id }) => id)));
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
      'minutes',
      'startsAt',
      'views',
      'publishedAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.guides()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
