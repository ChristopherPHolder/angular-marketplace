import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';
import { MovingCarousel } from '@marketplace/interactions/moving-a-carousel';
import { ListingCarouselOptions } from '../listing-carousel-options';

/**
 * Cards in a row, and a part of the next one, so everybody sees there is more.
 */
@Component({
  selector: 'blocks-listing-carousel-peek',
  imports: [
    BlockHeading,
    Link,
    ListingMinimalCard,
    MarketLink,
    MovingCarousel,
    Swiper,
    SwiperSlide,
    TextPipe,
  ],
  templateUrl: './listing-carousel-peek.html',
  styles: `
    .top {
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      margin-block-end: calc(var(--space) * 4);
      color: var(--color-text);
    }
    .top a {
      flex: none;
      font: 600 1rem var(--font-body);
    }
  `,
})
export class ListingCarouselPeek {
  readonly options = input.required<ListingCarouselOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
