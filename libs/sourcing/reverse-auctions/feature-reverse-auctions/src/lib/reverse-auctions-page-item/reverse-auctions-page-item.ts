import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { AuctionSale } from '@marketplace/entities/auction-sale/model';
import { AuctionSaleTitlePipe } from '@marketplace/entities/auction-sale/ui';

/** Tells one of the auctions from the others. */
@Component({
  selector: 'sourcing-reverse-auctions-page-item',
  imports: [AuctionSaleTitlePipe, Image, MarketLink],
  template: `<ds-image [src]="auctionSale().cover?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'sourcing/reverse-auctions/reverse-auction/' + auctionSale().id
        "
        >{{ auctionSale() | auctionSaleTitle }}</a
      >
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class ReverseAuctionsPageItem {
  readonly auctionSale = input.required<AuctionSale>();
}
