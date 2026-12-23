import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';

import { LotBoard } from '../lot-board/lot-board';
import { LotMonth } from '../lot-month/lot-month';
import { LotTimeline } from '../lot-timeline/lot-timeline';
import { LotComparison } from '../lot-comparison/lot-comparison';
import { LotBreakdown } from '../lot-breakdown/lot-breakdown';
import { LotFigures } from '../lot-figures/lot-figures';
import { LotWall } from '../lot-wall/lot-wall';
import { LotListSheet } from '../lot-list-sheet/lot-list-sheet';
import { LotBulk } from '../lot-bulk/lot-bulk';

/** The lots of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-lot-ways',
  imports: [
    LotBoard,
    LotBreakdown,
    LotBulk,
    LotComparison,
    LotFigures,
    LotListSheet,
    LotMonth,
    LotTimeline,
    LotWall,
    TextPipe,
  ],
  templateUrl: './lot-ways.html',
  styleUrl: './lot-ways.scss',
})
export class LotWays {
  readonly lots = input.required<readonly Lot[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Lot['status'];
  }>();

  protected readonly way = signal('list');
}
