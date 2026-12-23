import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Experiment } from '@marketplace/entities/experiment/model';

import { ExperimentBoard } from '../experiment-board/experiment-board';
import { ExperimentMonth } from '../experiment-month/experiment-month';
import { ExperimentTimeline } from '../experiment-timeline/experiment-timeline';
import { ExperimentComparison } from '../experiment-comparison/experiment-comparison';
import { ExperimentBreakdown } from '../experiment-breakdown/experiment-breakdown';
import { ExperimentFigures } from '../experiment-figures/experiment-figures';
import { ExperimentListSheet } from '../experiment-list-sheet/experiment-list-sheet';
import { ExperimentBulk } from '../experiment-bulk/experiment-bulk';

/** The experiments of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-experiment-ways',
  imports: [
    ExperimentBoard,
    ExperimentBreakdown,
    ExperimentBulk,
    ExperimentComparison,
    ExperimentFigures,
    ExperimentListSheet,
    ExperimentMonth,
    ExperimentTimeline,
    TextPipe,
  ],
  templateUrl: './experiment-ways.html',
  styleUrl: './experiment-ways.scss',
})
export class ExperimentWays {
  readonly experiments = input.required<readonly Experiment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Experiment['status'];
  }>();

  protected readonly way = signal('list');
}
