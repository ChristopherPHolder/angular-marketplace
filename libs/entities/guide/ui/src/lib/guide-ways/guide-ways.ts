import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Guide } from '@marketplace/entities/guide/model';

import { GuideBoard } from '../guide-board/guide-board';
import { GuideMonth } from '../guide-month/guide-month';
import { GuideTimeline } from '../guide-timeline/guide-timeline';
import { GuidePlaces } from '../guide-places/guide-places';
import { GuideComparison } from '../guide-comparison/guide-comparison';
import { GuideBreakdown } from '../guide-breakdown/guide-breakdown';
import { GuideFigures } from '../guide-figures/guide-figures';
import { GuideWall } from '../guide-wall/guide-wall';
import { GuideListSheet } from '../guide-list-sheet/guide-list-sheet';
import { GuideBulk } from '../guide-bulk/guide-bulk';

/** The guides of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-guide-ways',
  imports: [
    GuideBoard,
    GuideBreakdown,
    GuideBulk,
    GuideComparison,
    GuideFigures,
    GuideListSheet,
    GuideMonth,
    GuidePlaces,
    GuideTimeline,
    GuideWall,
    TextPipe,
  ],
  templateUrl: './guide-ways.html',
  styleUrl: './guide-ways.scss',
})
export class GuideWays {
  readonly guides = input.required<readonly Guide[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Guide['status'];
  }>();

  protected readonly way = signal('list');
}
