import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  AUCTION_SALE_STATUSES,
  AuctionSale,
  auctionSaleOption,
} from '@marketplace/entities/auction-sale/model';

/** Where it stands, in a word and a color: planned, open for bids, closed, settled, cancelled. */
@Component({
  selector: 'entity-auction-sale-label',
  imports: [Badge, TextPipe],
  templateUrl: './auction-sale-label.html',
  styleUrl: './auction-sale-label.scss',
})
export class AuctionSaleLabel {
  readonly auctionSale = input.required<AuctionSale>();

  protected readonly status = computed(() =>
    auctionSaleOption(AUCTION_SALE_STATUSES, this.auctionSale().status),
  );
}
