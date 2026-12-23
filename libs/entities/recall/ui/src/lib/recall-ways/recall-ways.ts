import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Recall } from '@marketplace/entities/recall/model';

import { RecallBoard } from '../recall-board/recall-board';
import { RecallMonth } from '../recall-month/recall-month';
import { RecallTimeline } from '../recall-timeline/recall-timeline';
import { RecallComparison } from '../recall-comparison/recall-comparison';
import { RecallBreakdown } from '../recall-breakdown/recall-breakdown';
import { RecallFigures } from '../recall-figures/recall-figures';
import { RecallListSheet } from '../recall-list-sheet/recall-list-sheet';
import { RecallBulk } from '../recall-bulk/recall-bulk';

/** The recalls of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-recall-ways',
  imports: [
    RecallBoard,
    RecallBreakdown,
    RecallBulk,
    RecallComparison,
    RecallFigures,
    RecallListSheet,
    RecallMonth,
    RecallTimeline,
    TextPipe,
  ],
  templateUrl: './recall-ways.html',
  styleUrl: './recall-ways.scss',
})
export class RecallWays {
  readonly recalls = input.required<readonly Recall[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Recall['status'];
  }>();

  protected readonly way = signal('list');
}
