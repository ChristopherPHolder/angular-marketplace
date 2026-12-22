import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Collection } from '@marketplace/entities/collection/model';
import { CollectionCard } from '@marketplace/entities/collection/ui';
import { CollectionCarouselOptions } from '../collection-carousel-options';

/** Goes on to the side, a few at a time. */
@Component({
  selector: 'discovery-collection-carousel-cards',
  imports: [CollectionCard, Swiper, SwiperSlide, TextPipe],
  template: `<ds-swiper
    [label]="options().title | text"
    [previousLabel]="'Previous' | text"
    [nextLabel]="'Next' | text"
    [itemsPerView]="1.4"
    [itemsPerViewWide]="4"
  >
    @for (item of collections(); track item.id) {
      <ds-swiper-slide
        ><entity-collection-card
          [collection]="item"
          [link]="'discovery/collections/collection/' + item.id"
      /></ds-swiper-slide>
    }
  </ds-swiper>`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class CollectionCarouselCards {
  readonly options = input.required<CollectionCarouselOptions>();
  readonly collections = input.required<readonly Collection[]>();
}
