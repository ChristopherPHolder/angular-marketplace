import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ApiError } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { listingTitle } from '@marketplace/entities/listing/model';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { ListingDetailsPageActionsMenu } from '../listing-details-page-actions-menu/listing-details-page-actions-menu';
import { ListingDetailsPageHeader } from '../listing-details-page-header/listing-details-page-header';
import { ListingDetailsPageHistory } from '../listing-details-page-history/listing-details-page-history';
import { ListingDetailsPageMainSection } from '../listing-details-page-main-section/listing-details-page-main-section';
import { ListingDetailsPageRelatedSection } from '../listing-details-page-related-section/listing-details-page-related-section';
import { ListingDetailsPageSkeleton } from '../listing-details-page-skeleton/listing-details-page-skeleton';
import { ListingDetailsPageSummary } from '../listing-details-page-summary/listing-details-page-summary';

/** Listing details: Everything about it, from the seller and from us. */
@Component({
  selector: 'listing-listing-details-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingDetailsPageActionsMenu,
    ListingDetailsPageHeader,
    ListingDetailsPageHistory,
    ListingDetailsPageMainSection,
    ListingDetailsPageRelatedSection,
    ListingDetailsPageSkeleton,
    ListingDetailsPageSummary,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-details-page.html',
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
export class ListingDetailsPage {
  private readonly store = inject(DetailsStore);
  private readonly seo = inject(Seo);

  private readonly params = toSignal(inject(ActivatedRoute).params, {
    requireSync: true,
  });
  /** From the address. */
  protected readonly id = computed((): string => this.params()['id']);

  protected readonly listing = this.store.one(this.id);
  protected readonly isGone = computed(() => {
    const error = this.listing.error();
    return error instanceof ApiError && error.status === 404;
  });
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    (this.around.hasValue() ? (this.around.value()?.items ?? []) : [])
      .filter(({ id }) => id !== this.id())
      .slice(0, 4),
  );

  constructor() {
    effect(() => {
      const listing = this.listing.hasValue()
        ? this.listing.value()
        : undefined;
      this.seo.describe({
        title: listing ? listingTitle(listing) : 'Listing details',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      });
    });
  }
}
