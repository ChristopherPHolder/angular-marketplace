import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { sellerTitle } from '@marketplace/entities/seller/model';
import { SellersStore } from '@marketplace/listing/sellers/data-access';
import { SellerProfilePageHeader } from '../seller-profile-page-header/seller-profile-page-header';
import { SellerProfilePageMainSection } from '../seller-profile-page-main-section/seller-profile-page-main-section';
import { SellerProfilePageRelatedSection } from '../seller-profile-page-related-section/seller-profile-page-related-section';
import { SellerProfilePageSkeleton } from '../seller-profile-page-skeleton/seller-profile-page-skeleton';
import { SellerProfilePageSummary } from '../seller-profile-page-summary/seller-profile-page-summary';

const ACTIONS: readonly MenuAction[] = [
  { name: 'message.start', label: 'Write a message', icon: 'message' },
];

/** Who they are, and how others found them. */
@Component({
  selector: 'listing-seller-profile-page',
  imports: [
    ActionsMenu,
    LoadFailure,
    Moments,
    PageLayout,
    SellerProfilePageHeader,
    SellerProfilePageMainSection,
    SellerProfilePageRelatedSection,
    SellerProfilePageSkeleton,
    SellerProfilePageSummary,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-profile-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block: calc(var(--space) * 6);
    }
    .columns > div {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 8);
      min-inline-size: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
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
  protected readonly moments = computed((): readonly Moment[] => {
    const seller = this.seller.hasValue() ? this.seller.value() : undefined;
    return [{ label: 'Here since', at: seller?.joinedAt }];
  });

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
