import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ApiError } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { sellerTitle } from '@marketplace/entities/seller/model';
import { SellersStore } from '@marketplace/listing/sellers/data-access';
import { SellerProfilePageActionsMenu } from '../seller-profile-page-actions-menu/seller-profile-page-actions-menu';
import { SellerProfilePageHeader } from '../seller-profile-page-header/seller-profile-page-header';
import { SellerProfilePageHistory } from '../seller-profile-page-history/seller-profile-page-history';
import { SellerProfilePageMainSection } from '../seller-profile-page-main-section/seller-profile-page-main-section';
import { SellerProfilePageRelatedSection } from '../seller-profile-page-related-section/seller-profile-page-related-section';
import { SellerProfilePageSkeleton } from '../seller-profile-page-skeleton/seller-profile-page-skeleton';
import { SellerProfilePageSummary } from '../seller-profile-page-summary/seller-profile-page-summary';

/** Seller profile: Who they are, and how others found them. */
@Component({
  selector: 'listing-seller-profile-page',
  imports: [
    EmptyState,
    ErrorMessage,
    PageLayout,
    SellerProfilePageActionsMenu,
    SellerProfilePageHeader,
    SellerProfilePageHistory,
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
  private readonly seo = inject(Seo);

  private readonly params = toSignal(inject(ActivatedRoute).params, {
    requireSync: true,
  });
  /** From the address. */
  protected readonly id = computed((): string => this.params()['id']);

  protected readonly seller = this.store.one(this.id);
  protected readonly isGone = computed(() => {
    const error = this.seller.error();
    return error instanceof ApiError && error.status === 404;
  });
  private readonly around = this.store.listings(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    (this.around.hasValue() ? (this.around.value()?.items ?? []) : []).slice(
      0,
      4,
    ),
  );

  constructor() {
    effect(() => {
      const seller = this.seller.hasValue() ? this.seller.value() : undefined;
      this.seo.describe({
        title: seller ? sellerTitle(seller) : 'Seller profile',
        description: seller?.about,
        image: seller?.logo?.src,
      });
    });
  }
}
