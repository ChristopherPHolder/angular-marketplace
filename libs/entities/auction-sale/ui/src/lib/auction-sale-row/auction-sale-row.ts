import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  AUCTION_SALE_KIND_OPTIONS,
  AuctionSale,
  auctionSaleOption,
} from '@marketplace/entities/auction-sale/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AuctionSaleLabel } from '../auction-sale-label/auction-sale-label';
import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-auction-sale-row',
  imports: [
    AuctionSaleLabel,
    AuctionSaleTitlePipe,
    Badge,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './auction-sale-row.html',
  styleUrl: './auction-sale-row.scss',
})
export class AuctionSaleRow {
  readonly auctionSale = input.required<AuctionSale>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    auctionSaleOption(AUCTION_SALE_KIND_OPTIONS, this.auctionSale().kind),
  );
}
