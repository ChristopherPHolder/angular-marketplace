import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Training } from '@marketplace/entities/training/model';

import { TrainingBoard } from '../training-board/training-board';
import { TrainingMonth } from '../training-month/training-month';
import { TrainingTimeline } from '../training-timeline/training-timeline';
import { TrainingComparison } from '../training-comparison/training-comparison';
import { TrainingBreakdown } from '../training-breakdown/training-breakdown';
import { TrainingFigures } from '../training-figures/training-figures';
import { TrainingWall } from '../training-wall/training-wall';
import { TrainingListSheet } from '../training-list-sheet/training-list-sheet';
import { TrainingBulk } from '../training-bulk/training-bulk';

/** The trainings of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-training-ways',
  imports: [
    TextPipe,
    TrainingBoard,
    TrainingBreakdown,
    TrainingBulk,
    TrainingComparison,
    TrainingFigures,
    TrainingListSheet,
    TrainingMonth,
    TrainingTimeline,
    TrainingWall,
  ],
  templateUrl: './training-ways.html',
  styleUrl: './training-ways.scss',
})
export class TrainingWays {
  readonly trainings = input.required<readonly Training[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Training['status'];
  }>();

  protected readonly way = signal('list');
}
