import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  REPORT_STATUSES,
  Report,
  nextReportStatuses,
} from '@marketplace/entities/report/model';

/** Every status one report can have, where it is now and what may come next. */
@Component({
  selector: 'entity-report-flow',
  imports: [TextPipe],
  templateUrl: './report-flow.html',
  styleUrl: './report-flow.scss',
})
export class ReportFlow {
  readonly report = input.required<Report>();

  protected readonly looking = linkedSignal(() => this.report().status);
  protected readonly steps = computed(() => {
    const next = nextReportStatuses(this.report());
    return REPORT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.report().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextReportStatuses({
      ...this.report(),
      status: this.looking(),
    });
    return REPORT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
