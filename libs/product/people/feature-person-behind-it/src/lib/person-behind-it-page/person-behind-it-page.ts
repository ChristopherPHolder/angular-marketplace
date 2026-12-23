import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Listing,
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
import { PeopleStore } from '@marketplace/product/people/data-access';

/** Who made it, how long they have done so, and what else they offer. */
@Component({
  selector: 'product-person-behind-it-page',
  imports: [
    ActionsMenu,
    Alert,
    ListingCollection,
    ListingFacts,
    ListingInspector,
    ListingLabel,
    ListingPictures,
    ListingStory,
    ListingTitlePipe,
    LoadFailure,
    LoadingState,
    PageLayout,
    PriceLabel,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './person-behind-it-page.html',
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
export class PersonBehindItPage {
  private readonly store = inject(PeopleStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly listing = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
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

  constructor() {
    describePage(() => {
      const listing = this.listing.hasValue()
        ? this.listing.value()
        : undefined;
      return {
        title: listing ? listingTitle(listing) : 'Person behind it',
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
