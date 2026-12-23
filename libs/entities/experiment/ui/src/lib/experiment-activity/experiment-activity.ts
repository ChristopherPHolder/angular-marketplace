import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Experiment } from '@marketplace/entities/experiment/model';

import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** What happened to one experiment and what is still ahead, from its dates. */
@Component({
  selector: 'entity-experiment-activity',
  imports: [DatePipe, ExperimentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './experiment-activity.html',
  styleUrl: './experiment-activity.scss',
})
export class ExperimentActivity {
  readonly experiment = input.required<Experiment>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Started', at: this.experiment().startedAt }]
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
