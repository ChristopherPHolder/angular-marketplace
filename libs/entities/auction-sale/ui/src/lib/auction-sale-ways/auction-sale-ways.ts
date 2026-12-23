import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { AuctionSale } from '@marketplace/entities/auction-sale/model';

import { AuctionSaleBoard } from '../auction-sale-board/auction-sale-board';
import { AuctionSaleMonth } from '../auction-sale-month/auction-sale-month';
import { AuctionSaleTimeline } from '../auction-sale-timeline/auction-sale-timeline';
import { AuctionSalePlaces } from '../auction-sale-places/auction-sale-places';
import { AuctionSaleComparison } from '../auction-sale-comparison/auction-sale-comparison';
import { AuctionSaleBreakdown } from '../auction-sale-breakdown/auction-sale-breakdown';
import { AuctionSaleFigures } from '../auction-sale-figures/auction-sale-figures';
import { AuctionSaleWall } from '../auction-sale-wall/auction-sale-wall';
import { AuctionSaleListSheet } from '../auction-sale-list-sheet/auction-sale-list-sheet';
import { AuctionSaleBulk } from '../auction-sale-bulk/auction-sale-bulk';

/** The auctions of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-auction-sale-ways',
  imports: [
    AuctionSaleBoard,
    AuctionSaleBreakdown,
    AuctionSaleBulk,
    AuctionSaleComparison,
    AuctionSaleFigures,
    AuctionSaleListSheet,
    AuctionSaleMonth,
    AuctionSalePlaces,
    AuctionSaleTimeline,
    AuctionSaleWall,
    TextPipe,
  ],
  templateUrl: './auction-sale-ways.html',
  styleUrl: './auction-sale-ways.scss',
})
export class AuctionSaleWays {
  readonly auctionSales = input.required<readonly AuctionSale[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: AuctionSale['status'];
  }>();

  protected readonly way = signal('list');
}
