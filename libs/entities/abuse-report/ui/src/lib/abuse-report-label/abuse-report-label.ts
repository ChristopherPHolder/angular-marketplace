import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ABUSE_REPORT_STATUSES,
  AbuseReport,
  abuseReportOption,
} from '@marketplace/entities/abuse-report/model';

/** Where it stands, in a word and a color: open, being looked at, acted on, nothing found. */
@Component({
  selector: 'entity-abuse-report-label',
  imports: [Badge, TextPipe],
  templateUrl: './abuse-report-label.html',
  styleUrl: './abuse-report-label.scss',
})
export class AbuseReportLabel {
  readonly abuseReport = input.required<AbuseReport>();

  protected readonly status = computed(() =>
    abuseReportOption(ABUSE_REPORT_STATUSES, this.abuseReport().status),
  );
}
