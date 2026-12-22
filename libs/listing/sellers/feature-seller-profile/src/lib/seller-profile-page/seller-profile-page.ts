import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  CardGrid,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';
import { sellerTitle } from '@marketplace/entities/seller/model';
import {
  SellerHighlight,
  SellerLabel,
  SellerTitlePipe,
} from '@marketplace/entities/seller/ui';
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
    CardGrid,
    ListingMinimalCard,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    SellerHighlight,
    SellerLabel,
    SellerProfilePageFacts,
    SellerProfilePageStory,
    SellerTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-profile-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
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
