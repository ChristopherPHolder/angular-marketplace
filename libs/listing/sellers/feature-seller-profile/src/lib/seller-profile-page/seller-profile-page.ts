import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { sellerTitle } from '@marketplace/entities/seller/model';
import { SellersStore } from '@marketplace/listing/sellers/data-access';
import { SellerProfilePageFacts } from '../seller-profile-page-facts/seller-profile-page-facts';
import { SellerProfilePageHeading } from '../seller-profile-page-heading/seller-profile-page-heading';
import { SellerProfilePageRelated } from '../seller-profile-page-related/seller-profile-page-related';
import { SellerProfilePageSkeleton } from '../seller-profile-page-skeleton/seller-profile-page-skeleton';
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
    LoadFailure,
    PageLayout,
    SellerProfilePageFacts,
    SellerProfilePageHeading,
    SellerProfilePageRelated,
    SellerProfilePageSkeleton,
    SellerProfilePageStory,
    Slot,
  ],
  templateUrl: './seller-profile-page.html',
})
export class SellerProfilePage {
  private readonly store = inject(SellersStore);

  protected readonly id = injectRouteId();
  protected readonly seller = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );
  protected readonly actions = ACTIONS;

  constructor() {
    describePage(() => {
      const seller = this.seller.hasValue() ? this.seller.value() : undefined;
      return {
        title: seller ? sellerTitle(seller) : 'Seller profile',
        description: seller?.about,
        image: seller?.logo?.src,
      };
    });
  }
}
