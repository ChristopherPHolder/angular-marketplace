import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_SUBJECT_OPTIONS,
  AbuseReport,
} from '@marketplace/entities/abuse-report/model';

import { AbuseReportTitlePipe } from '../abuse-report-title-pipe';

/** All reports as one table for paper, with sums below. */
@Component({
  selector: 'entity-abuse-report-list-sheet',
  imports: [AbuseReportTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './abuse-report-list-sheet.html',
  styleUrl: './abuse-report-list-sheet.scss',
})
export class AbuseReportListSheet {
  readonly abuseReports = input.required<readonly AbuseReport[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ABUSE_REPORT_SUBJECT_OPTIONS =
    ABUSE_REPORT_SUBJECT_OPTIONS;
  protected readonly ABUSE_REPORT_REASON_OPTIONS = ABUSE_REPORT_REASON_OPTIONS;
  protected readonly ABUSE_REPORT_PRIORITY_OPTIONS =
    ABUSE_REPORT_PRIORITY_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
