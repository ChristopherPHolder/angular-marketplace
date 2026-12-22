import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { Rating } from '@marketplace/design-system/rating';
import { Seller } from '@marketplace/entities/seller/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { SellerLabel } from '../seller-label/seller-label';
import { SellerTitlePipe } from '../seller-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-seller-row',
  imports: [
    Avatar,
    CardLink,
    MarketLink,
    NumberPipe,
    Rating,
    SellerLabel,
    SellerTitlePipe,
    TextPipe,
  ],
  templateUrl: './seller-row.html',
  styleUrl: './seller-row.scss',
})
export class SellerRow {
  readonly seller = input.required<Seller>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
