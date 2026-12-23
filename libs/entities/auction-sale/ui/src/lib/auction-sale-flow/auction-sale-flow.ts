import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  AUCTION_SALE_STATUSES,
  AuctionSale,
  nextAuctionSaleStatuses,
} from '@marketplace/entities/auction-sale/model';

/** Every status one auction can have, where it is now and what may come next. */
@Component({
  selector: 'entity-auction-sale-flow',
  imports: [TextPipe],
  templateUrl: './auction-sale-flow.html',
  styleUrl: './auction-sale-flow.scss',
})
export class AuctionSaleFlow {
  readonly auctionSale = input.required<AuctionSale>();

  protected readonly looking = linkedSignal(() => this.auctionSale().status);
  protected readonly steps = computed(() => {
    const next = nextAuctionSaleStatuses(this.auctionSale());
    return AUCTION_SALE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.auctionSale().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextAuctionSaleStatuses({
      ...this.auctionSale(),
      status: this.looking(),
    });
    return AUCTION_SALE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
