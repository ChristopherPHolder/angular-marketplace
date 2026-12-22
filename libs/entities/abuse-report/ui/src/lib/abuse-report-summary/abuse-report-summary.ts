import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_STATUSES,
  ABUSE_REPORT_SUBJECT_OPTIONS,
  AbuseReport,
  abuseReportOption,
} from '@marketplace/entities/abuse-report/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-abuse-report-summary',
  imports: [Badge, DatePipe, TextPipe],
  templateUrl: './abuse-report-summary.html',
  styleUrl: './abuse-report-summary.scss',
})
export class AbuseReportSummary {
  readonly abuseReport = input.required<AbuseReport>();

  protected readonly status = computed(() =>
    abuseReportOption(ABUSE_REPORT_STATUSES, this.abuseReport().status),
  );
  protected readonly subjectOption = computed(() =>
    abuseReportOption(ABUSE_REPORT_SUBJECT_OPTIONS, this.abuseReport().subject),
  );
  protected readonly reasonOption = computed(() =>
    abuseReportOption(ABUSE_REPORT_REASON_OPTIONS, this.abuseReport().reason),
  );
  protected readonly priorityOption = computed(() =>
    abuseReportOption(
      ABUSE_REPORT_PRIORITY_OPTIONS,
      this.abuseReport().priority,
    ),
  );
}
