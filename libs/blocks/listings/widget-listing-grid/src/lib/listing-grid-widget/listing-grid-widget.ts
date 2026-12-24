import { Component, inject } from '@angular/core';
import { ListingsStore } from '@marketplace/blocks/listings/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingGridEven } from '../listing-grid-even/listing-grid-even';
import { ListingGridFeaturedFirst } from '../listing-grid-featured-first/listing-grid-featured-first';
import { ListingGridMasonry } from '../listing-grid-masonry/listing-grid-masonry';
import { ListingGridSmallRows } from '../listing-grid-small-rows/listing-grid-small-rows';
import {
  ListingGridOptions,
  readListingGridOptions,
} from '../listing-grid-options';

/** What each choice of a market means for the list. */
const SORT = {
  newest: '-publishedAt',
  'most-wanted': '-favorites',
  cheapest: 'price',
};

/**
 * Things for sale in a grid: what is new, what people save most or what costs
 * least.
 */
@Component({
  selector: 'blocks-listing-grid-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingGridEven,
    ListingGridFeaturedFirst,
    ListingGridMasonry,
    ListingGridSmallRows,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './listing-grid-widget.html',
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
export class ListingGridWidget {
  private readonly widget = injectWidget<ListingGridOptions>();
  private readonly store = inject(ListingsStore);
  protected readonly design = this.widget.design ?? 'even';
  protected readonly options = readListingGridOptions(this.widget.options);
  protected readonly listings = this.store.listings(() => ({
    filters: {
      status: 'live',
      ...(this.options.category && { categoryId: this.options.category }),
    },
    sort: SORT[this.options.show],
    pageSize: this.options.count,
  }));
}
