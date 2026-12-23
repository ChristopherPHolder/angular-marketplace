import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Report } from '@marketplace/entities/report/model';

import { ReportTitlePipe } from '../report-title-pipe';

/** What happened to one report and what is still ahead, from its dates. */
@Component({
  selector: 'entity-report-activity',
  imports: [DatePipe, NumberPipe, ReportTitlePipe, TextPipe],
  templateUrl: './report-activity.html',
  styleUrl: './report-activity.scss',
})
export class ReportActivity {
  readonly report = input.required<Report>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Last made', at: this.report().lastRunAt }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
