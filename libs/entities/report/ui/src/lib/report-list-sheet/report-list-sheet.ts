import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_TOPIC_OPTIONS,
  Report,
} from '@marketplace/entities/report/model';

import { ReportTitlePipe } from '../report-title-pipe';

/** All reports as one table for paper, with sums below. */
@Component({
  selector: 'entity-report-list-sheet',
  imports: [DatePipe, NumberPipe, ReportTitlePipe, TextPipe],
  templateUrl: './report-list-sheet.html',
  styleUrl: './report-list-sheet.scss',
})
export class ReportListSheet {
  readonly reports = input.required<readonly Report[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.reports();
    return {
      rows: all.reduce((total, one) => total + (one.rows ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly REPORT_TOPIC_OPTIONS = REPORT_TOPIC_OPTIONS;
  protected readonly REPORT_SCHEDULE_OPTIONS = REPORT_SCHEDULE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
