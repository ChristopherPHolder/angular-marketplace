import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideCard } from '@marketplace/entities/guide/ui';
import { UpcomingEventsOptions } from '../upcoming-events-options';

/** Goes on to the side, a few at a time. */
@Component({
  selector: 'discovery-upcoming-events-carousel',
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
          [link]="'discovery/events/event/' + item.id"
      /></ds-swiper-slide>
    }
  </ds-swiper>`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class UpcomingEventsCarousel {
  readonly options = input.required<UpcomingEventsOptions>();
  readonly guides = input.required<readonly Guide[]>();
}
