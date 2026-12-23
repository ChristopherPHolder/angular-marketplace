import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';

import { LiveShowBoard } from '../live-show-board/live-show-board';
import { LiveShowMonth } from '../live-show-month/live-show-month';
import { LiveShowTimeline } from '../live-show-timeline/live-show-timeline';
import { LiveShowComparison } from '../live-show-comparison/live-show-comparison';
import { LiveShowBreakdown } from '../live-show-breakdown/live-show-breakdown';
import { LiveShowFigures } from '../live-show-figures/live-show-figures';
import { LiveShowWall } from '../live-show-wall/live-show-wall';
import { LiveShowListSheet } from '../live-show-list-sheet/live-show-list-sheet';
import { LiveShowBulk } from '../live-show-bulk/live-show-bulk';

/** The live shows of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-live-show-ways',
  imports: [
    LiveShowBoard,
    LiveShowBreakdown,
    LiveShowBulk,
    LiveShowComparison,
    LiveShowFigures,
    LiveShowListSheet,
    LiveShowMonth,
    LiveShowTimeline,
    LiveShowWall,
    TextPipe,
  ],
  templateUrl: './live-show-ways.html',
  styleUrl: './live-show-ways.scss',
})
export class LiveShowWays {
  readonly liveShows = input.required<readonly LiveShow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: LiveShow['status'];
  }>();

  protected readonly way = signal('list');
}
