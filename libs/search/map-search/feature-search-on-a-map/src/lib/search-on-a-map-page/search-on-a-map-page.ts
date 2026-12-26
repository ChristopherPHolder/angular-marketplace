import { Component, computed, inject, signal } from '@angular/core';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MapSearchStore } from '@marketplace/search/map-search/data-access';
import { Bounds, isWithin } from '@marketplace/toolkit/geometry';
import { SearchOnAMapPageMainSection } from '../search-on-a-map-page-main-section/search-on-a-map-page-main-section';
import { SearchOnAMapPageRelatedSection } from '../search-on-a-map-page-related-section/search-on-a-map-page-related-section';

/** Move the map, and the list follows. */
@Component({
  selector: 'search-search-on-a-map-page',
  imports: [
    ErrorMessage,
    LoadingState,
    PageHeading,
    PageLayout,
    SearchOnAMapPageMainSection,
    SearchOnAMapPageRelatedSection,
    Slot,
    TextPipe,
  ],
  templateUrl: './search-on-a-map-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 3fr) minmax(18rem, 2fr);
      }
    }
  `,
})
export class SearchOnAMapPage {
  private readonly store = inject(MapSearchStore);

  private readonly address = injectListAddress({
    sort: '-publishedAt',
    pageSize: 100,
  });
  protected readonly listings = keepShowing(
    this.store.list(this.address.request),
  );
  protected readonly all = computed(() => this.listings.value()?.items ?? []);
  protected readonly selected = signal<string | undefined>(undefined);
  protected readonly area = signal<Bounds | undefined>(undefined);
  /** What the part of the map somebody looks at has. */
  protected readonly visible = computed(() => {
    const area = this.area();
    if (!area) return this.all();
    return this.all().filter(({ location: { coordinates } }) =>
      isWithin(coordinates, area),
    );
  });

  constructor() {
    describePage(() => ({
      title: 'Search on a map',
      description: 'Move the map, and the list follows.',
    }));
  }
}
