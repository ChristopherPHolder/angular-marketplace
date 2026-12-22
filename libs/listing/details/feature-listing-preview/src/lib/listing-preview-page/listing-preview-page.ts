import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { listingTitle } from '@marketplace/entities/listing/model';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { ListingPreviewPageHeader } from '../listing-preview-page-header/listing-preview-page-header';
import { ListingPreviewPageMainSection } from '../listing-preview-page-main-section/listing-preview-page-main-section';
import { ListingPreviewPageRelatedSection } from '../listing-preview-page-related-section/listing-preview-page-related-section';
import { ListingPreviewPageSkeleton } from '../listing-preview-page-skeleton/listing-preview-page-skeleton';
import { ListingPreviewPageSummary } from '../listing-preview-page-summary/listing-preview-page-summary';

const ACTIONS: readonly MenuAction[] = [
  { name: 'bag.add', label: 'Add to bag', icon: 'bag' },
  { name: 'saved.toggle', label: 'Save it for later', icon: 'heart' },
  { name: 'compare.add', label: 'Compare', icon: 'copy' },
  { name: 'offer.start', label: 'Make an offer', icon: 'tag' },
  { name: 'report.start', label: 'Report it', icon: 'flag' },
];

/** This is how it looks once it is published. */
@Component({
  selector: 'listing-listing-preview-page',
  imports: [
    ActionsMenu,
    ListingPreviewPageHeader,
    ListingPreviewPageMainSection,
    ListingPreviewPageRelatedSection,
    ListingPreviewPageSkeleton,
    ListingPreviewPageSummary,
    LoadFailure,
    Moments,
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
export class ListingPreviewPage {
  private readonly store = inject(DetailsStore);

  protected readonly id = injectRouteId();
  protected readonly listing = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );
  protected readonly actions = ACTIONS;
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
        title: listing ? listingTitle(listing) : 'Listing preview',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      };
    });
  }
}
