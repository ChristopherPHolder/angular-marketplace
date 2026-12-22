import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { listingTitle } from '@marketplace/entities/listing/model';
import { WantedStore } from '@marketplace/search/wanted/data-access';
import { WantedAdPageFacts } from '../wanted-ad-page-facts/wanted-ad-page-facts';
import { WantedAdPageHeading } from '../wanted-ad-page-heading/wanted-ad-page-heading';
import { WantedAdPageMedia } from '../wanted-ad-page-media/wanted-ad-page-media';
import { WantedAdPageRelated } from '../wanted-ad-page-related/wanted-ad-page-related';
import { WantedAdPageSkeleton } from '../wanted-ad-page-skeleton/wanted-ad-page-skeleton';
import { WantedAdPageStory } from '../wanted-ad-page-story/wanted-ad-page-story';

/** What somebody is looking for, and what they would pay. */
@Component({
  selector: 'search-wanted-ad-page',
  imports: [
    ActionsMenu,
    LoadFailure,
    PageLayout,
    Slot,
    WantedAdPageFacts,
    WantedAdPageHeading,
    WantedAdPageMedia,
    WantedAdPageRelated,
    WantedAdPageSkeleton,
    WantedAdPageStory,
  ],
  templateUrl: './wanted-ad-page.html',
})
export class WantedAdPage {
  private readonly store = inject(WantedStore);

  protected readonly id = injectRouteId();
  protected readonly listing = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const listing = this.listing.hasValue()
        ? this.listing.value()
        : undefined;
      return {
        title: listing ? listingTitle(listing) : 'Wanted ad',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      };
    });
  }
}
