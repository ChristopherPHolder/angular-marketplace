import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { Rating } from '@marketplace/design-system/rating';
import { Seller } from '@marketplace/entities/seller/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { SellerTitlePipe } from '../seller-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-seller-tile',
  imports: [
    Avatar,
    CardLink,
    MarketLink,
    NumberPipe,
    Rating,
    SellerTitlePipe,
    TextPipe,
  ],
  templateUrl: './seller-tile.html',
  styleUrl: './seller-tile.scss',
})
export class SellerTile {
  readonly seller = input.required<Seller>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
