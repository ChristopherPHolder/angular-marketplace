import { Component, computed, inject, viewChild } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindInspector, KindLabel } from '@marketplace/core/kinds/ui';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  asVariant,
  CHOSEN_VARIANT,
  chosenVariant,
  Listing,
  LISTING_KIND,
  listingPrice,
} from '@marketplace/entities/listing/model';
import {
  ListingCollection,
  ListingFacts,
  ListingPictures,
  ListingStory,
} from '@marketplace/entities/listing/ui';
import { PriceLabel } from '@marketplace/entities/price/ui';
import { DetailsStore } from '@marketplace/listing/details/data-access';

/** This is how it looks once it is published. */
@Component({
  selector: 'listing-listing-preview-page',
  imports: [
    ActionsMenu,
    Alert,
    KindInspector,
    KindLabel,
    ListingCollection,
    ListingFacts,
    ListingPictures,
    ListingStory,
    LoadFailure,
    LoadingState,
    PageLayout,
    PriceLabel,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-preview-page.html',
  styles: `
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
export class ListingPreviewPage {
  protected readonly listingKind = LISTING_KIND;
  private readonly store = inject(DetailsStore);

  protected readonly saving = new Attempt();

  private readonly layout = viewChild.required(PageLayout);

  protected readonly id = injectRouteId();
  protected readonly listing = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );
  /** In the size or colour somebody chose in a widget of this page. */
  private readonly version = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const chosen = this.layout().state.get(CHOSEN_VARIANT);
    return listing && asVariant(listing, chosenVariant(listing, chosen));
  });
  protected readonly price = computed(() => {
    const version = this.version();
    return version && listingPrice(version);
  });

  constructor() {
    describePage(() => {
      const listing = this.listing.hasValue()
        ? this.listing.value()
        : undefined;
      return {
        title: listing ? LISTING_KIND.titleOf(listing) : 'Listing preview',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      };
    });
  }

  protected async save(changes: Partial<Listing>): Promise<void> {
    const listing = this.listing.value();
    if (!listing) return;
    await this.saving.run(async () =>
      this.listing.set(await this.store.change(listing.id, changes)),
    );
  }
}
