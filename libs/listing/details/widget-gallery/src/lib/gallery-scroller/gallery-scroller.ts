import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Listing } from '@marketplace/entities/listing/model';
import { GalleryOptions } from '../gallery-options';
import { GalleryStage } from '../gallery-stage/gallery-stage';

/** Pictures side by side, to push along with a thumb. */
@Component({
  selector: 'listing-gallery-scroller',
  imports: [GalleryStage, Swiper, SwiperSlide, TextPipe],
  template: `<ds-swiper
    itemsPerView="1.1"
    [itemsPerViewWide]="2.2"
    [label]="'Pictures' | text"
    [previousLabel]="'Previous picture' | text"
    [nextLabel]="'Next picture' | text"
  >
    @for (picture of pictures(); track picture.src) {
      <ds-swiper-slide>
        <listing-gallery-stage
          [picture]="picture"
          [ratio]="options().ratio"
          [priority]="$first"
          [listingId]="$first ? listing().id : ''"
          (opened)="opened.emit($index)"
        />
      </ds-swiper-slide>
    }
  </ds-swiper>`,
})
export class GalleryScroller {
  readonly options = input.required<GalleryOptions>();
  readonly listing = input.required<Listing>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();
}
