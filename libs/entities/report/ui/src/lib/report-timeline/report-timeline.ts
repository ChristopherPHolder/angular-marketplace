import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_TOPIC_OPTIONS,
  Report,
} from '@marketplace/entities/report/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReportTitlePipe } from '../report-title-pipe';

/** Reports in the order of last made, month by month. */
@Component({
  selector: 'entity-report-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, ReportTitlePipe, TextPipe],
  templateUrl: './report-timeline.html',
  styleUrl: './report-timeline.scss',
})
export class ReportTimeline {
  readonly reports = input.required<readonly Report[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.reports()
      .filter((one) => one.lastRunAt)
      .sort((a, b) => (a.lastRunAt ?? '').localeCompare(b.lastRunAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Report[]>();
    for (const one of dated) {
      const month = (one.lastRunAt ?? '').slice(0, 7);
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
  protected readonly REPORT_TOPIC_OPTIONS = REPORT_TOPIC_OPTIONS;
  protected readonly REPORT_SCHEDULE_OPTIONS = REPORT_SCHEDULE_OPTIONS;
}
