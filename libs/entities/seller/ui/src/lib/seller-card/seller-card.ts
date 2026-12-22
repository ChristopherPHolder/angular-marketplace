import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Seller } from '@marketplace/entities/seller/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { SellerHighlight } from '../seller-highlight/seller-highlight';
import { SellerLabel } from '../seller-label/seller-label';
import { SellerTitlePipe } from '../seller-title-pipe';

/** Seller for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-seller-card',
  imports: [
    Avatar,
    Card,
    CardLink,
    DatePipe,
    MarketLink,
    SellerHighlight,
    SellerLabel,
    SellerTitlePipe,
    TextPipe,
  ],
  templateUrl: './seller-card.html',
  styleUrl: './seller-card.scss',
})
export class SellerCard {
  readonly seller = input.required<Seller>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
