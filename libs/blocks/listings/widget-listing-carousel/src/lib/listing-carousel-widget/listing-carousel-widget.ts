import { Component, inject } from '@angular/core';
import { ListingsStore } from '@marketplace/blocks/listings/data-access';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ListingCarouselCoverflow } from '../listing-carousel-coverflow/listing-carousel-coverflow';
import { ListingCarouselFullBleed } from '../listing-carousel-full-bleed/listing-carousel-full-bleed';
import {
  ListingCarouselOptions,
  readListingCarouselOptions,
} from '../listing-carousel-options';
import { ListingCarouselPeek } from '../listing-carousel-peek/listing-carousel-peek';

/** What each choice of a market means for the list. */
const SORT = {
  newest: '-publishedAt',
  'most-wanted': '-favorites',
  cheapest: 'price',
  'ending-soon': 'endsAt',
};

/**
 * Things for sale in a row: what is new, what people save most or what costs
 * least, or which auctions are over next.
 */
@Component({
  selector: 'blocks-listing-carousel-widget',
  imports: [
    ListingCarouselCoverflow,
    ListingCarouselFullBleed,
    ListingCarouselPeek,
    WidgetFrame,
  ],
  templateUrl: './listing-carousel-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ListingCarouselWidget {
  private readonly widget = injectWidget<ListingCarouselOptions>();
  private readonly store = inject(ListingsStore);
  protected readonly design = this.widget.design ?? 'peek';
  protected readonly options = readListingCarouselOptions(this.widget.options);
  protected readonly listings = this.store.listings(() => ({
    filters: {
      status: 'live',
      ...(this.options.show === 'ending-soon' && { saleMode: 'auction' }),
      ...(this.options.category && { categoryId: this.options.category }),
    },
    sort: SORT[this.options.show],
    pageSize: this.options.count,
  }));
}
