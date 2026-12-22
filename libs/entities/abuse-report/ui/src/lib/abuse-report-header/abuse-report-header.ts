import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_STATUSES,
  AbuseReport,
  abuseReportOption,
  abuseReportTitle,
} from '@marketplace/entities/abuse-report/model';

import { AbuseReportHighlight } from '../abuse-report-highlight/abuse-report-highlight';

/** The top of a page about one report. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-abuse-report-header',
  imports: [AbuseReportHighlight, Badge, DatePipe, Icon, TextPipe],
  templateUrl: './abuse-report-header.html',
  styleUrl: './abuse-report-header.scss',
})
export class AbuseReportHeader {
  readonly abuseReport = input.required<AbuseReport>();

  protected readonly title = computed(() =>
    abuseReportTitle(this.abuseReport()),
  );
  protected readonly status = computed(() =>
    abuseReportOption(ABUSE_REPORT_STATUSES, this.abuseReport().status),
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
