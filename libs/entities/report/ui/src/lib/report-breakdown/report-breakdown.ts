import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_STATUSES,
  REPORT_TOPIC_OPTIONS,
  Report,
} from '@marketplace/entities/report/model';

/** How many reports there are of each kind and what they add up to. */
@Component({
  selector: 'entity-report-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './report-breakdown.html',
  styleUrl: './report-breakdown.scss',
})
export class ReportBreakdown {
  readonly reports = input.required<readonly Report[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'topic' | 'schedule'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? REPORT_STATUSES
        : by === 'topic'
          ? REPORT_TOPIC_OPTIONS
          : REPORT_SCHEDULE_OPTIONS;
    const all = this.reports();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.rows ?? 0), 0),
      };
    });
  });
}
