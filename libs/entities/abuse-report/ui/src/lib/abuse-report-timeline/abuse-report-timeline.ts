import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AbuseReportTitlePipe } from '../abuse-report-title-pipe';

/** Reports in the order of reported, month by month. */
@Component({
  selector: 'entity-abuse-report-timeline',
  imports: [AbuseReportTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './abuse-report-timeline.html',
  styleUrl: './abuse-report-timeline.scss',
})
export class AbuseReportTimeline {
  readonly abuseReports = input.required<readonly AbuseReport[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.abuseReports()
      .filter((one) => one.reportedAt)
      .sort((a, b) => (a.reportedAt ?? '').localeCompare(b.reportedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, AbuseReport[]>();
    for (const one of dated) {
      const month = (one.reportedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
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
}
