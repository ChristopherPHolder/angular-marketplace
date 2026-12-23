import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';

import { CoverBoard } from '../cover-board/cover-board';
import { CoverMonth } from '../cover-month/cover-month';
import { CoverTimeline } from '../cover-timeline/cover-timeline';
import { CoverComparison } from '../cover-comparison/cover-comparison';
import { CoverBreakdown } from '../cover-breakdown/cover-breakdown';
import { CoverFigures } from '../cover-figures/cover-figures';
import { CoverListSheet } from '../cover-list-sheet/cover-list-sheet';
import { CoverBulk } from '../cover-bulk/cover-bulk';

/** The covers of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-cover-ways',
  imports: [
    CoverBoard,
    CoverBreakdown,
    CoverBulk,
    CoverComparison,
    CoverFigures,
    CoverListSheet,
    CoverMonth,
    CoverTimeline,
    TextPipe,
  ],
  templateUrl: './cover-ways.html',
  styleUrl: './cover-ways.scss',
})
export class CoverWays {
  readonly covers = input.required<readonly Cover[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Cover['status'];
  }>();

  protected readonly way = signal('list');
}
