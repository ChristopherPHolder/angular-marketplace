import { Component, booleanAttribute, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Metric } from '@marketplace/entities/metric/model';

import { MetricTitlePipe } from '../metric-title-pipe';

/** Tick several numbers to take them out as a table. */
@Component({
  selector: 'entity-metric-bulk',
  imports: [MetricTitlePipe, NumberPipe, TextPipe],
  templateUrl: './metric-bulk.html',
  styleUrl: './metric-bulk.scss',
})
export class MetricBulk {
  readonly metrics = input.required<readonly Metric[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.metrics().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'group',
      'unit',
      'value',
      'measuredAt',
      'before',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.metrics()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
