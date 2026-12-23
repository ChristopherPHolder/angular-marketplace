import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Metric } from '@marketplace/entities/metric/model';

import { MetricTitlePipe } from '../metric-title-pipe';

/** What happened to one number and what is still ahead, from its dates. */
@Component({
  selector: 'entity-metric-activity',
  imports: [DatePipe, MetricTitlePipe, NumberPipe, TextPipe],
  templateUrl: './metric-activity.html',
  styleUrl: './metric-activity.scss',
})
export class MetricActivity {
  readonly metric = input.required<Metric>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Measured', at: this.metric().measuredAt }]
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
