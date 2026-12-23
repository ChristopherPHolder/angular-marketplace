import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Experiment } from '@marketplace/entities/experiment/model';

import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** All experiments as one table for paper, with sums below. */
@Component({
  selector: 'entity-experiment-list-sheet',
  imports: [DatePipe, ExperimentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './experiment-list-sheet.html',
  styleUrl: './experiment-list-sheet.scss',
})
export class ExperimentListSheet {
  readonly experiments = input.required<readonly Experiment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.experiments();
    return {
      lift: all.reduce((total, one) => total + (one.lift ?? 0), 0),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
