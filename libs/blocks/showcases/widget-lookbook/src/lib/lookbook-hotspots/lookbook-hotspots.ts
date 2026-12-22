import { Component, computed, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Popover, PopoverTrigger } from '@marketplace/design-system/popover';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { LookbookOptions } from '../lookbook-options';

/** One scene with points on it. Each says what it is and what it costs. */
@Component({
  selector: 'blocks-lookbook-hotspots',
  imports: [
    BlockHeading,
    Icon,
    Link,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    Popover,
    PopoverTrigger,
    TextPipe,
  ],
  templateUrl: './lookbook-hotspots.html',
  styleUrl: './lookbook-hotspots.scss',
})
export class LookbookHotspots {
  readonly options = input.required<LookbookOptions>();
  readonly listings = input.required<readonly Listing[]>();

  /** The scene of the market, or else one made of its newest pictures. */
  protected readonly panels = computed(() => {
    const { picture, shows, spots } = this.options();
    if (picture) {
      return [
        {
          picture: { src: picture, alt: shows, width: 1600, height: 900 },
          spots: this.listings().flatMap((listing) =>
            spots
              .filter((spot) => spot.listing === listing.id)
              .map(({ left, top }) => ({ listing, left, top })),
          ),
        },
      ];
    }
    return this.listings()
      .filter(({ pictures }) => pictures.length)
      .slice(0, 3)
      .map((listing) => ({
        picture: listing.pictures[0],
        spots: [{ listing, left: 50, top: 74 }],
      }));
  });
}
