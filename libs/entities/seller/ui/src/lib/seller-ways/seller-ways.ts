import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Seller } from '@marketplace/entities/seller/model';

import { SellerBoard } from '../seller-board/seller-board';
import { SellerMonth } from '../seller-month/seller-month';
import { SellerTimeline } from '../seller-timeline/seller-timeline';
import { SellerPlaces } from '../seller-places/seller-places';
import { SellerComparison } from '../seller-comparison/seller-comparison';
import { SellerBreakdown } from '../seller-breakdown/seller-breakdown';
import { SellerFigures } from '../seller-figures/seller-figures';
import { SellerWall } from '../seller-wall/seller-wall';
import { SellerListSheet } from '../seller-list-sheet/seller-list-sheet';
import { SellerBulk } from '../seller-bulk/seller-bulk';

/** The sellers of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-seller-ways',
  imports: [
    SellerBoard,
    SellerBreakdown,
    SellerBulk,
    SellerComparison,
    SellerFigures,
    SellerListSheet,
    SellerMonth,
    SellerPlaces,
    SellerTimeline,
    SellerWall,
    TextPipe,
  ],
  templateUrl: './seller-ways.html',
  styleUrl: './seller-ways.scss',
})
export class SellerWays {
  readonly sellers = input.required<readonly Seller[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Seller['status'];
  }>();

  protected readonly way = signal('list');
}
