import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Bidder } from '@marketplace/entities/bidder/model';

import { BidderBoard } from '../bidder-board/bidder-board';
import { BidderMonth } from '../bidder-month/bidder-month';
import { BidderTimeline } from '../bidder-timeline/bidder-timeline';
import { BidderComparison } from '../bidder-comparison/bidder-comparison';
import { BidderBreakdown } from '../bidder-breakdown/bidder-breakdown';
import { BidderFigures } from '../bidder-figures/bidder-figures';
import { BidderListSheet } from '../bidder-list-sheet/bidder-list-sheet';
import { BidderBulk } from '../bidder-bulk/bidder-bulk';

/** The bidders of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-bidder-ways',
  imports: [
    BidderBoard,
    BidderBreakdown,
    BidderBulk,
    BidderComparison,
    BidderFigures,
    BidderListSheet,
    BidderMonth,
    BidderTimeline,
    TextPipe,
  ],
  templateUrl: './bidder-ways.html',
  styleUrl: './bidder-ways.scss',
})
export class BidderWays {
  readonly bidders = input.required<readonly Bidder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Bidder['status'];
  }>();

  protected readonly way = signal('list');
}
