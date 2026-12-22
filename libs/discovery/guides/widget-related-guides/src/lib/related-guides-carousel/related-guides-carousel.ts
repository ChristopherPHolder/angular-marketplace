import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideCard } from '@marketplace/entities/guide/ui';
import { RelatedGuidesOptions } from '../related-guides-options';

/** Goes on to the side, a few at a time. */
@Component({
  selector: 'discovery-related-guides-carousel',
  imports: [GuideCard, Swiper, SwiperSlide, TextPipe],
  template: `<ds-swiper
    [label]="options().title | text"
    [previousLabel]="'Previous' | text"
    [nextLabel]="'Next' | text"
    [itemsPerView]="1.4"
    [itemsPerViewWide]="4"
  >
    @for (item of guides(); track item.id) {
      <ds-swiper-slide
        ><entity-guide-card
          [guide]="item"
          [link]="'discovery/guides/guide/' + item.id"
      /></ds-swiper-slide>
    }
  </ds-swiper>`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class RelatedGuidesCarousel {
  readonly options = input.required<RelatedGuidesOptions>();
  readonly guides = input.required<readonly Guide[]>();
}
