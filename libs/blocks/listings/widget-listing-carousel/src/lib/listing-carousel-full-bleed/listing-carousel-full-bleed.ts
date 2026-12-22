import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { MovingCarousel } from '@marketplace/interactions/moving-a-carousel';
import { ListingCarouselOptions } from '../listing-carousel-options';

/** Tall pictures without a gap between them, like a wall one walks along. */
@Component({
  selector: 'blocks-listing-carousel-full-bleed',
  imports: [
    BlockHeading,
    Icon,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    MovingCarousel,
    Swiper,
    SwiperSlide,
    TextPipe,
  ],
  templateUrl: './listing-carousel-full-bleed.html',
  styleUrl: './listing-carousel-full-bleed.scss',
})
export class ListingCarouselFullBleed {
  readonly options = input.required<ListingCarouselOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
