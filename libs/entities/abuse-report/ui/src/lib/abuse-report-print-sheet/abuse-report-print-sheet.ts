import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_SUBJECT_OPTIONS,
  AbuseReport,
} from '@marketplace/entities/abuse-report/model';

import { AbuseReportLabel } from '../abuse-report-label/abuse-report-label';
import { AbuseReportTitlePipe } from '../abuse-report-title-pipe';

/** One report on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-abuse-report-print-sheet',
  imports: [AbuseReportLabel, AbuseReportTitlePipe, DatePipe, TextPipe],
  templateUrl: './abuse-report-print-sheet.html',
  styleUrl: './abuse-report-print-sheet.scss',
})
export class AbuseReportPrintSheet {
  readonly abuseReport = input.required<AbuseReport>();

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
