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
  REPORT_STATUSES,
  Report,
  nextReportStatuses,
} from '@marketplace/entities/report/model';

import { ReportLabel } from '../report-label/report-label';
import { ReportTitlePipe } from '../report-title-pipe';

/** Tick several reports to take them out as a table or move them on together. */
@Component({
  selector: 'entity-report-bulk',
  imports: [NumberPipe, ReportLabel, ReportTitlePipe, TextPipe],
  templateUrl: './report-bulk.html',
  styleUrl: './report-bulk.scss',
})
export class ReportBulk {
  readonly reports = input.required<readonly Report[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Report['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.reports().filter(({ id }) => this.chosen().has(id));
    return REPORT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextReportStatuses(one).includes(value)),
    );
  });

  protected move(status: Report['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.reports().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'topic',
      'schedule',
      'rows',
      'lastRunAt',
      'title',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.reports()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
