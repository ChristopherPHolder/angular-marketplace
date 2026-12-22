import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Collection } from '@marketplace/entities/collection/model';
import { CollectionTile } from '@marketplace/entities/collection/ui';
import { CollectionCarouselOptions } from '../collection-carousel-options';

/** Tall pictures, like the covers of stories. */
@Component({
  selector: 'discovery-collection-carousel-covers',
  imports: [CollectionTile, Swiper, SwiperSlide, TextPipe],
  template: `<ds-swiper
    [label]="options().title | text"
    [previousLabel]="'Previous' | text"
    [nextLabel]="'Next' | text"
    [itemsPerView]="2.4"
    [itemsPerViewWide]="6"
  >
    @for (item of collections(); track item.id) {
      <ds-swiper-slide
        ><entity-collection-tile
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
export class CollectionCarouselCovers {
  readonly options = input.required<CollectionCarouselOptions>();
  readonly collections = input.required<readonly Collection[]>();
}
