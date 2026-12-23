import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  ABUSE_REPORT_STATUSES,
  AbuseReport,
  nextAbuseReportStatuses,
} from '@marketplace/entities/abuse-report/model';

/** Every status one report can have, where it is now and what may come next. */
@Component({
  selector: 'entity-abuse-report-flow',
  imports: [TextPipe],
  templateUrl: './abuse-report-flow.html',
  styleUrl: './abuse-report-flow.scss',
})
export class AbuseReportFlow {
  readonly abuseReport = input.required<AbuseReport>();

  protected readonly looking = linkedSignal(() => this.abuseReport().status);
  protected readonly steps = computed(() => {
    const next = nextAbuseReportStatuses(this.abuseReport());
    return ABUSE_REPORT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.abuseReport().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextAbuseReportStatuses({
      ...this.abuseReport(),
      status: this.looking(),
    });
    return ABUSE_REPORT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
