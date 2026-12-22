import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingCard } from '@marketplace/entities/listing/ui';
import { RecentlyViewedOptions } from '../recently-viewed-options';

/** Goes on to the side, a few at a time. */
@Component({
  selector: 'discovery-recently-viewed-carousel',
  imports: [ListingCard, Swiper, SwiperSlide, TextPipe],
  template: `<ds-swiper
    [label]="options().title | text"
    [previousLabel]="'Previous' | text"
    [nextLabel]="'Next' | text"
    [itemsPerView]="1.4"
    [itemsPerViewWide]="4"
  >
    @for (item of listings(); track item.id) {
      <ds-swiper-slide
        ><entity-listing-card
          [listing]="item"
          [link]="'listing/details/' + item.id"
      /></ds-swiper-slide>
    }
  </ds-swiper>`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class RecentlyViewedCarousel {
  readonly options = input.required<RecentlyViewedOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
