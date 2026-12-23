import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Experiment } from '@marketplace/entities/experiment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** Experiments in the order of started, month by month. */
@Component({
  selector: 'entity-experiment-timeline',
  imports: [DatePipe, ExperimentTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './experiment-timeline.html',
  styleUrl: './experiment-timeline.scss',
})
export class ExperimentTimeline {
  readonly experiments = input.required<readonly Experiment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.experiments()
      .filter((one) => one.startedAt)
      .sort((a, b) => (a.startedAt ?? '').localeCompare(b.startedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Experiment[]>();
    for (const one of dated) {
      const month = (one.startedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
