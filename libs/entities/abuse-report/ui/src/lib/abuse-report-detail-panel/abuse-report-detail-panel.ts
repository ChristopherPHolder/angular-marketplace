import { Component, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_SUBJECT_OPTIONS,
  AbuseReport,
} from '@marketplace/entities/abuse-report/model';

import { AbuseReportTitlePipe } from '../abuse-report-title-pipe';

/** Everything about one report beside a list, in groups that fold. */
@Component({
  selector: 'entity-abuse-report-detail-panel',
  imports: [AbuseReportTitlePipe, DatePipe, TextPipe],
  templateUrl: './abuse-report-detail-panel.html',
  styleUrl: './abuse-report-detail-panel.scss',
})
export class AbuseReportDetailPanel {
  readonly abuseReport = input.required<AbuseReport>();

  protected readonly copied = signal(false);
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

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.abuseReport().id);
    this.copied.set(true);
  }
}
