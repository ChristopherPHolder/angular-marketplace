import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { listingTitle } from '@marketplace/entities/listing/model';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { ListingPreviewPageFacts } from '../listing-preview-page-facts/listing-preview-page-facts';
import { ListingPreviewPageHeading } from '../listing-preview-page-heading/listing-preview-page-heading';
import { ListingPreviewPageMedia } from '../listing-preview-page-media/listing-preview-page-media';
import { ListingPreviewPageRelated } from '../listing-preview-page-related/listing-preview-page-related';
import { ListingPreviewPageSkeleton } from '../listing-preview-page-skeleton/listing-preview-page-skeleton';
import { ListingPreviewPageStory } from '../listing-preview-page-story/listing-preview-page-story';

const ACTIONS: readonly MenuAction[] = [
  { name: 'bag.add', label: 'Add to bag', icon: 'bag', isMain: true },
  { name: 'saved.toggle', label: 'Save it for later', icon: 'heart' },
  { name: 'compare.add', label: 'Compare', icon: 'copy' },
  { name: 'offer.start', label: 'Make an offer', icon: 'tag', isMain: true },
  { name: 'report.start', label: 'Report it', icon: 'flag' },
];

/** This is how it looks once it is published. */
@Component({
  selector: 'listing-listing-preview-page',
  imports: [
    ActionsMenu,
    ListingPreviewPageFacts,
    ListingPreviewPageHeading,
    ListingPreviewPageMedia,
    ListingPreviewPageRelated,
    ListingPreviewPageSkeleton,
    ListingPreviewPageStory,
    LoadFailure,
    PageLayout,
    Slot,
  ],
  templateUrl: './listing-preview-page.html',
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
