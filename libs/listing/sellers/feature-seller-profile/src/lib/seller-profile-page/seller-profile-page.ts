import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { KindHighlight, KindLabel } from '@marketplace/core/kinds/ui';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Image } from '@marketplace/design-system/image';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { SELLER_KIND } from '@marketplace/entities/seller/model';
import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';
import { SellersStore } from '@marketplace/listing/sellers/data-access';
import { SellerProfilePageFacts } from '../seller-profile-page-facts/seller-profile-page-facts';
import { SellerProfilePageStory } from '../seller-profile-page-story/seller-profile-page-story';

const ACTIONS: readonly MenuAction[] = [
  {
    name: 'message.start',
    label: 'Write a message',
    icon: 'message',
    isMain: true,
  },
];

/** Who they are, and how others found them. */
@Component({
  selector: 'listing-seller-profile-page',
  imports: [
    ActionsMenu,
    Image,
    KindHighlight,
    KindLabel,
    ListingCollection,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    SellerProfilePageFacts,
    SellerProfilePageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-profile-page.html',
  styles: `
    .cover {
      margin-block-end: calc(var(--space) * 4);
      border-radius: var(--radius);
      overflow: clip;
    }
    entity-listing-collection:not(:last-child) {
      margin-block-end: calc(var(--space) * 8);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SellerProfilePage {
  protected readonly sellerKind = SELLER_KIND;
  protected readonly sellerViews = SELLER_VIEWS;
  private readonly store = inject(SellersStore);

  protected readonly id = injectRouteId();
  protected readonly seller = this.store.one(this.id);
  private readonly found = computed(() =>
    this.seller.hasValue() ? this.seller.value() : undefined,
  );
  private readonly chosen = this.store.listingsWith(
    () => this.found()?.featuredIds ?? [],
  );
  /** What is sold since then is gone, and nobody puts things of others there. */
  protected readonly featured = computed(() =>
    this.chosen.hasValue()
      ? (this.chosen.value() ?? []).filter(
          ({ sellerId, status }) => sellerId === this.id() && status === 'live',
        )
      : [],
  );
  private readonly forSale = this.store.listings(() => {
    const sellerId = this.id();
    return sellerId
      ? { filters: { sellerId, status: 'live' }, pageSize: 12 }
      : undefined;
  });
  protected readonly others = computed(() => {
    const featured = new Set(this.featured().map(({ id }) => id));
    const all = this.forSale.hasValue() ? this.forSale.value().items : [];
    return all.filter(({ id }) => !featured.has(id));
  });

  protected readonly actions = ACTIONS;

  constructor() {
    describePage(() => {
      const seller = this.found();
      return {
        title: seller ? SELLER_KIND.titleOf(seller) : 'Seller profile',
        description: seller?.about,
        image: seller?.logo?.src,
      };
    });
  }
}
