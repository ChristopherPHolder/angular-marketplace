import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  listingPrice,
  listingTitle,
} from '@marketplace/entities/listing/model';
import {
  ListingCollection,
  ListingFacts,
  ListingInspector,
  ListingLabel,
  ListingPictures,
  ListingStory,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import { PriceLabel } from '@marketplace/entities/price/ui';
import { PurchaseListsStore } from '@marketplace/procurement/purchase-lists/data-access';

/** Everything on the list, with the price it has today. */
@Component({
  selector: 'procurement-purchase-list-page',
  imports: [
    ActionsMenu,
    ListingCollection,
    ListingFacts,
    ListingInspector,
    ListingLabel,
    ListingPictures,
    ListingStory,
    ListingTitlePipe,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    PriceLabel,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './purchase-list-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    .amount {
      margin: 0;
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
  `,
})
export class PurchaseListPage {
  private readonly store = inject(PurchaseListsStore);

  protected readonly id = injectRouteId();
  protected readonly listing = this.store.listing(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );
  protected readonly price = computed(() => {
    return this.listing.hasValue()
      ? listingPrice(this.listing.value())
      : undefined;
  });

  protected readonly moments = computed((): readonly Moment[] => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return [
      { label: 'Ends', at: listing?.endsAt },
      { label: 'Published', at: listing?.publishedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const listing = this.listing.hasValue()
        ? this.listing.value()
        : undefined;
      return {
        title: listing ? listingTitle(listing) : 'Purchase list',
        description: listing?.description,
        isPrivate: true,
      };
    });
  }
}
