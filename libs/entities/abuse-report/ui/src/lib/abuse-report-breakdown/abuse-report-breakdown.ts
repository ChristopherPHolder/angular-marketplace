import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_STATUSES,
  ABUSE_REPORT_SUBJECT_OPTIONS,
  AbuseReport,
} from '@marketplace/entities/abuse-report/model';

/** How many reports there are of each kind. */
@Component({
  selector: 'entity-abuse-report-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './abuse-report-breakdown.html',
  styleUrl: './abuse-report-breakdown.scss',
})
export class AbuseReportBreakdown {
  readonly abuseReports = input.required<readonly AbuseReport[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'subject' | 'reason' | 'priority'>(
    'status',
  );
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? ABUSE_REPORT_STATUSES
        : by === 'subject'
          ? ABUSE_REPORT_SUBJECT_OPTIONS
          : by === 'reason'
            ? ABUSE_REPORT_REASON_OPTIONS
            : ABUSE_REPORT_PRIORITY_OPTIONS;
    const all = this.abuseReports();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
