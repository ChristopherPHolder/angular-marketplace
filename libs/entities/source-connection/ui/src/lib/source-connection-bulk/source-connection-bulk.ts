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
  SOURCE_CONNECTION_STATUSES,
  SourceConnection,
  nextSourceConnectionStatuses,
} from '@marketplace/entities/source-connection/model';

import { SourceConnectionLabel } from '../source-connection-label/source-connection-label';
import { SourceConnectionTitlePipe } from '../source-connection-title-pipe';

/** Tick several connected sources to take them out as a table or move them on together. */
@Component({
  selector: 'entity-source-connection-bulk',
  imports: [
    NumberPipe,
    SourceConnectionLabel,
    SourceConnectionTitlePipe,
    TextPipe,
  ],
  templateUrl: './source-connection-bulk.html',
  styleUrl: './source-connection-bulk.scss',
})
export class SourceConnectionBulk {
  readonly sourceConnections = input.required<readonly SourceConnection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: SourceConnection['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.sourceConnections().filter(({ id }) =>
      this.chosen().has(id),
    );
    return SOURCE_CONNECTION_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) =>
          nextSourceConnectionStatuses(one).includes(value),
        ),
    );
  });

  protected move(status: SourceConnection['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.sourceConnections().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'schedule',
      'items',
      'lastRunAt',
      'successRate',
      'milliseconds',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.sourceConnections()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
