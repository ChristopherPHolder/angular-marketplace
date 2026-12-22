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
import { ListingPreviewPageActionsMenu } from '../listing-preview-page-actions-menu/listing-preview-page-actions-menu';
import { ListingPreviewPageHeader } from '../listing-preview-page-header/listing-preview-page-header';
import { ListingPreviewPageHistory } from '../listing-preview-page-history/listing-preview-page-history';
import { ListingPreviewPageMainSection } from '../listing-preview-page-main-section/listing-preview-page-main-section';
import { ListingPreviewPageRelatedSection } from '../listing-preview-page-related-section/listing-preview-page-related-section';
import { ListingPreviewPageSkeleton } from '../listing-preview-page-skeleton/listing-preview-page-skeleton';
import { ListingPreviewPageSummary } from '../listing-preview-page-summary/listing-preview-page-summary';

/** Listing preview: This is how it looks once it is published. */
@Component({
  selector: 'listing-listing-preview-page',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingPreviewPageActionsMenu,
    ListingPreviewPageHeader,
    ListingPreviewPageHistory,
    ListingPreviewPageMainSection,
    ListingPreviewPageRelatedSection,
    ListingPreviewPageSkeleton,
    ListingPreviewPageSummary,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-preview-page.html',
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
export class ListingPreviewPage {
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
        title: listing ? listingTitle(listing) : 'Listing preview',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      });
    });
  }
}
