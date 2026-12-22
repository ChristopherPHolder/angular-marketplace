import { Component, inject } from '@angular/core';
import { ListingsStore } from '@marketplace/blocks/listings/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { ListingCarouselCoverflow } from '../listing-carousel-coverflow/listing-carousel-coverflow';
import { ListingCarouselFullBleed } from '../listing-carousel-full-bleed/listing-carousel-full-bleed';
import {
  ListingCarouselOptions,
  readListingCarouselOptions,
} from '../listing-carousel-options';
import { ListingCarouselPeek } from '../listing-carousel-peek/listing-carousel-peek';
import { ListingCarouselSkeleton } from '../listing-carousel-skeleton/listing-carousel-skeleton';

/** What each choice of a market means for the list. */
const SORT = {
  newest: '-publishedAt',
  'most-wanted': '-favorites',
  cheapest: 'price',
};

/**
 * Things for sale in a row: what is new, what people save most or what costs
 * least.
 */
@Component({
  selector: 'blocks-listing-carousel-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingCarouselCoverflow,
    ListingCarouselFullBleed,
    ListingCarouselPeek,
    ListingCarouselSkeleton,
    TextPipe,
  ],
  templateUrl: './listing-carousel-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
})
export class ListingCarouselWidget {
  private readonly widget = injectWidget<ListingCarouselOptions>();
  private readonly store = inject(ListingsStore);
  protected readonly design = this.widget.design ?? 'peek';
  protected readonly options = readListingCarouselOptions(this.widget.options);
  protected readonly listings = this.store.listings(() => ({
    filters: {
      status: 'live',
      ...(this.options.category && { categoryId: this.options.category }),
    },
    sort: SORT[this.options.show],
    pageSize: this.options.count,
  }));
}
