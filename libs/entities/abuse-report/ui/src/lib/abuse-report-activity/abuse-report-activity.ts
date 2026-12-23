import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { AbuseReport } from '@marketplace/entities/abuse-report/model';

import { AbuseReportTitlePipe } from '../abuse-report-title-pipe';

/** What happened to one report and what is still ahead, from its dates. */
@Component({
  selector: 'entity-abuse-report-activity',
  imports: [AbuseReportTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './abuse-report-activity.html',
  styleUrl: './abuse-report-activity.scss',
})
export class AbuseReportActivity {
  readonly abuseReport = input.required<AbuseReport>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Reported', at: this.abuseReport().reportedAt }]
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
