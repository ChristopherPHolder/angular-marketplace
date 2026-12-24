import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ListingLabel,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import {
  SELLER_KIND_OPTIONS,
  sellerOption,
} from '@marketplace/entities/seller/model';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import {
  ListingHeadingOptions,
  readListingHeadingOptions,
} from '../listing-heading-options';

/**
 * What the page is about, as its heading. For a market where that stands
 * somewhere else than next to the price, see `replaces` of a page.
 */
@Component({
  selector: 'listing-listing-heading-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Icon,
    ListingLabel,
    ListingTitlePipe,
    LoadingState,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './listing-heading-widget.html',
  styleUrl: './listing-heading-widget.scss',
  host: { '[class]': 'design' },
})
export class ListingHeadingWidget {
  private readonly widget = injectWidget<ListingHeadingOptions>();
  private readonly store = inject(DetailsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'plain';
  protected readonly options = readListingHeadingOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  private readonly seller = this.store.seller(() =>
    this.options.account && this.listing.hasValue()
      ? this.listing.value()?.sellerId
      : undefined,
  );
  protected readonly account = computed(() => {
    const seller = this.seller.hasValue() ? this.seller.value() : undefined;
    return seller && sellerOption(SELLER_KIND_OPTIONS, seller.kind).label;
  });
}
