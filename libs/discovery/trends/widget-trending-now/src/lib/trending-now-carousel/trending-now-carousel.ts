import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Category } from '@marketplace/entities/category/model';
import { CategoryCard } from '@marketplace/entities/category/ui';
import { TrendingNowOptions } from '../trending-now-options';

/** Goes on to the side, a few at a time. */
@Component({
  selector: 'discovery-trending-now-carousel',
  imports: [CategoryCard, Swiper, SwiperSlide, TextPipe],
  template: `<ds-swiper
    [label]="options().title | text"
    [previousLabel]="'Previous' | text"
    [nextLabel]="'Next' | text"
    [itemsPerView]="1.4"
    [itemsPerViewWide]="4"
  >
    @for (item of categories(); track item.id) {
      <ds-swiper-slide
        ><entity-category-card
          [category]="item"
          [link]="'discovery/categories/category/' + item.id"
      /></ds-swiper-slide>
    }
  </ds-swiper>`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class TrendingNowCarousel {
  readonly options = input.required<TrendingNowOptions>();
  readonly categories = input.required<readonly Category[]>();
}
