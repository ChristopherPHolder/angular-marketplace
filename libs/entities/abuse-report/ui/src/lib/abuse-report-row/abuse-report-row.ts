import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_STATUSES,
  AbuseReport,
  abuseReportOption,
  abuseReportTitle,
} from '@marketplace/entities/abuse-report/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-abuse-report-row',
  imports: [Badge, CardLink, DatePipe, Icon, MarketLink, TextPipe],
  templateUrl: './abuse-report-row.html',
  styleUrl: './abuse-report-row.scss',
})
export class AbuseReportRow {
  readonly abuseReport = input.required<AbuseReport>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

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
