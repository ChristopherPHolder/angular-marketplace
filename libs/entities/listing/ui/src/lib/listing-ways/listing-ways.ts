import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Listing } from '@marketplace/entities/listing/model';

import { ListingBoard } from '../listing-board/listing-board';
import { ListingMonth } from '../listing-month/listing-month';
import { ListingTimeline } from '../listing-timeline/listing-timeline';
import { ListingComparison } from '../listing-comparison/listing-comparison';
import { ListingBreakdown } from '../listing-breakdown/listing-breakdown';
import { ListingFigures } from '../listing-figures/listing-figures';
import { ListingWall } from '../listing-wall/listing-wall';
import { ListingListSheet } from '../listing-list-sheet/listing-list-sheet';
import { ListingBulk } from '../listing-bulk/listing-bulk';

/** The listings of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-listing-ways',
  imports: [
    ListingBoard,
    ListingBreakdown,
    ListingBulk,
    ListingComparison,
    ListingFigures,
    ListingListSheet,
    ListingMonth,
    ListingTimeline,
    ListingWall,
    TextPipe,
  ],
  templateUrl: './listing-ways.html',
  styleUrl: './listing-ways.scss',
})
export class ListingWays {
  readonly listings = input.required<readonly Listing[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Listing['status'];
  }>();

  protected readonly way = signal('list');
}
