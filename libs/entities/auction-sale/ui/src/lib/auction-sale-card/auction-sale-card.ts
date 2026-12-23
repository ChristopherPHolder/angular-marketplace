import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { AuctionSale } from '@marketplace/entities/auction-sale/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AuctionSaleHighlight } from '../auction-sale-highlight/auction-sale-highlight';
import { AuctionSaleLabel } from '../auction-sale-label/auction-sale-label';
import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** Auction for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-auction-sale-card',
  imports: [
    AuctionSaleHighlight,
    AuctionSaleLabel,
    AuctionSaleTitlePipe,
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './auction-sale-card.html',
  styleUrl: './auction-sale-card.scss',
})
export class AuctionSaleCard {
  readonly auctionSale = input.required<AuctionSale>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
