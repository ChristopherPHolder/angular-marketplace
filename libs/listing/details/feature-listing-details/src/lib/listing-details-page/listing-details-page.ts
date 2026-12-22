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
import { ListingDetailsPageHeader } from '../listing-details-page-header/listing-details-page-header';
import { ListingDetailsPageMainSection } from '../listing-details-page-main-section/listing-details-page-main-section';
import { ListingDetailsPageRelatedSection } from '../listing-details-page-related-section/listing-details-page-related-section';
import { ListingDetailsPageSkeleton } from '../listing-details-page-skeleton/listing-details-page-skeleton';
import { ListingDetailsPageSummary } from '../listing-details-page-summary/listing-details-page-summary';

const ACTIONS: readonly MenuAction[] = [
  { name: 'bag.add', label: 'Add to bag', icon: 'bag' },
  { name: 'saved.toggle', label: 'Save it for later', icon: 'heart' },
  { name: 'compare.add', label: 'Compare', icon: 'copy' },
  { name: 'offer.start', label: 'Make an offer', icon: 'tag' },
  { name: 'report.start', label: 'Report it', icon: 'flag' },
];

/** Everything about it, from the seller and from us. */
@Component({
  selector: 'listing-listing-details-page',
  imports: [
    ActionsMenu,
    ListingDetailsPageHeader,
    ListingDetailsPageMainSection,
    ListingDetailsPageRelatedSection,
    ListingDetailsPageSkeleton,
    ListingDetailsPageSummary,
    LoadFailure,
    Moments,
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
export class ListingDetailsPage {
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
        title: listing ? listingTitle(listing) : 'Listing details',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      };
    });
  }
}
