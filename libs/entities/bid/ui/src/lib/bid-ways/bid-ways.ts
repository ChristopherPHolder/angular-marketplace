import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Bid } from '@marketplace/entities/bid/model';

import { BidBoard } from '../bid-board/bid-board';
import { BidMonth } from '../bid-month/bid-month';
import { BidTimeline } from '../bid-timeline/bid-timeline';
import { BidComparison } from '../bid-comparison/bid-comparison';
import { BidBreakdown } from '../bid-breakdown/bid-breakdown';
import { BidFigures } from '../bid-figures/bid-figures';
import { BidListSheet } from '../bid-list-sheet/bid-list-sheet';
import { BidBulk } from '../bid-bulk/bid-bulk';

/** The bids of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-bid-ways',
  imports: [
    BidBoard,
    BidBreakdown,
    BidBulk,
    BidComparison,
    BidFigures,
    BidListSheet,
    BidMonth,
    BidTimeline,
    TextPipe,
  ],
  templateUrl: './bid-ways.html',
  styleUrl: './bid-ways.scss',
})
export class BidWays {
  readonly bids = input.required<readonly Bid[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Bid['status'];
  }>();

  protected readonly way = signal('list');
}
