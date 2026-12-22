import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { LocationStore } from '@marketplace/listing/location/data-access';
import { ListingMapPageFigures } from '../listing-map-page-figures/listing-map-page-figures';
import { ListingMapPageMainSection } from '../listing-map-page-main-section/listing-map-page-main-section';

/**
 * Where it is, and what is around it. The exact address comes after you agree.
 */
@Component({
  selector: 'listing-listing-map-page',
  imports: [
    Button,
    EmptyState,
    ListingMapPageFigures,
    ListingMapPageMainSection,
    LoadFailure,
    MarketLink,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-map-page.html',
})
export class ListingMapPage {
  private readonly query = toSignal(inject(ActivatedRoute).queryParams, {
    requireSync: true,
  });
  /** From the address: `?listingId=demo:12`. */
  protected readonly listingId = computed(
    (): string | undefined => this.query()['listingId'],
  );

  protected readonly listing = inject(LocationStore).listing(this.listingId);
  /** For the widgets around it. */
  protected readonly context = computed(
    (): Readonly<Record<string, string>> => {
      const listingId = this.listingId();
      return listingId ? { listingId } : {};
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Listing map',
      description:
        'Where it is, and what is around it. The exact address comes after you agree.',
    }));
  }
}
