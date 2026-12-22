import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Bid } from '@marketplace/entities/bid/model';
import { BidCard } from '@marketplace/entities/bid/ui';
import { BidHistoryOptions } from '../bid-history-options';

/** Goes on to the side, a few at a time. */
@Component({
  selector: 'purchase-bid-history-carousel',
  imports: [BidCard, Swiper, SwiperSlide, TextPipe],
  template: `<ds-swiper
    [label]="options().title | text"
    [previousLabel]="'Previous' | text"
    [nextLabel]="'Next' | text"
    [itemsPerView]="1.4"
    [itemsPerViewWide]="4"
  >
    @for (item of bids(); track item.id) {
      <ds-swiper-slide
        ><entity-bid-card [bid]="item" [link]="'purchase/auctions/' + item.id"
      /></ds-swiper-slide>
    }
  </ds-swiper>`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class BidHistoryCarousel {
  readonly options = input.required<BidHistoryOptions>();
  readonly bids = input.required<readonly Bid[]>();
}
