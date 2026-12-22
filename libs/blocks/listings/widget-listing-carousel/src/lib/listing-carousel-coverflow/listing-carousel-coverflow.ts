import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Turns } from '@marketplace/design-system/turns';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { ListingCarouselOptions } from '../listing-carousel-options';

/** Covers in a half circle: one faces you, the others turn away. */
@Component({
  selector: 'blocks-listing-carousel-coverflow',
  imports: [
    BlockHeading,
    Icon,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    SwipeArea,
    TextPipe,
    Turns,
  ],
  templateUrl: './listing-carousel-coverflow.html',
  styleUrl: './listing-carousel-coverflow.scss',
})
export class ListingCarouselCoverflow {
  readonly options = input.required<ListingCarouselOptions>();
  readonly listings = input.required<readonly Listing[]>();

  /** How many places from the front, the short way round. */
  protected away(index: number, at: number): number {
    const count = this.listings().length;
    const half = Math.floor(count / 2);
    return ((index - at + count + half) % count) - half;
  }
}
