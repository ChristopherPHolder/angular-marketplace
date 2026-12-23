import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  EXPERIMENT_STATUSES,
  Experiment,
} from '@marketplace/entities/experiment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** Experiments in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-experiment-board',
  imports: [DatePipe, ExperimentTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './experiment-board.html',
  styleUrl: './experiment-board.scss',
})
export class ExperimentBoard {
  readonly experiments = input.required<readonly Experiment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    EXPERIMENT_STATUSES.map((status) => {
      const all = this.experiments().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.lift ?? 0), 0),
      };
    }),
  );
}
