import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { listingTitle } from '@marketplace/entities/listing/model';
import { WantedStore } from '@marketplace/search/wanted/data-access';
import { WantedAdPageHeader } from '../wanted-ad-page-header/wanted-ad-page-header';
import { WantedAdPageMainSection } from '../wanted-ad-page-main-section/wanted-ad-page-main-section';
import { WantedAdPageRelatedSection } from '../wanted-ad-page-related-section/wanted-ad-page-related-section';
import { WantedAdPageSkeleton } from '../wanted-ad-page-skeleton/wanted-ad-page-skeleton';
import { WantedAdPageSummary } from '../wanted-ad-page-summary/wanted-ad-page-summary';

/** What somebody is looking for, and what they would pay. */
@Component({
  selector: 'search-wanted-ad-page',
  imports: [
    ActionsMenu,
    LoadFailure,
    Moments,
    PageLayout,
    Slot,
    TextPipe,
    WantedAdPageHeader,
    WantedAdPageMainSection,
    WantedAdPageRelatedSection,
    WantedAdPageSkeleton,
    WantedAdPageSummary,
  ],
  templateUrl: './wanted-ad-page.html',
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
        title: listing ? listingTitle(listing) : 'Wanted ad',
        description: listing?.description,
        image: listing?.pictures[0]?.src,
      };
    });
  }
}
