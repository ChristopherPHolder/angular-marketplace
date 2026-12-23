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
  ABUSE_REPORT_STATUSES,
  AbuseReport,
  nextAbuseReportStatuses,
} from '@marketplace/entities/abuse-report/model';

import { AbuseReportLabel } from '../abuse-report-label/abuse-report-label';
import { AbuseReportTitlePipe } from '../abuse-report-title-pipe';

/** Tick several reports to take them out as a table or move them on together. */
@Component({
  selector: 'entity-abuse-report-bulk',
  imports: [AbuseReportLabel, AbuseReportTitlePipe, NumberPipe, TextPipe],
  templateUrl: './abuse-report-bulk.html',
  styleUrl: './abuse-report-bulk.scss',
})
export class AbuseReportBulk {
  readonly abuseReports = input.required<readonly AbuseReport[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: AbuseReport['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.abuseReports().filter(({ id }) =>
      this.chosen().has(id),
    );
    return ABUSE_REPORT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextAbuseReportStatuses(one).includes(value)),
    );
  });

  protected move(status: AbuseReport['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.abuseReports().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'subject',
      'reason',
      'reportedAt',
      'priority',
      'subjectText',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.abuseReports()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
