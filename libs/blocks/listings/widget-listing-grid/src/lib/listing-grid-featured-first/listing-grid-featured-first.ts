import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingMinimalCard,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import { ListingGridOptions } from '../listing-grid-options';

/**
 * The first one large, with the others around it. The last row is always full.
 */
@Component({
  selector: 'blocks-listing-grid-featured-first',
  imports: [
    BlockHeading,
    Link,
    ListingMinimalCard,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './listing-grid-featured-first.html',
  styleUrl: './listing-grid-featured-first.scss',
})
export class ListingGridFeaturedFirst {
  readonly options = input.required<ListingGridOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
