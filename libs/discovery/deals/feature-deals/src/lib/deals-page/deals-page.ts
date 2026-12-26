import { Component } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  injectSearch,
  provideSearch,
} from '@marketplace/core/search/data-access';
import { SearchFilters } from '@marketplace/core/search/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingResults } from '@marketplace/entities/listing/ui';

/** Prices that really dropped, checked against the last thirty days. */
@Component({
  selector: 'discovery-deals-page',
  imports: [ListingResults, PageHeading, PageLayout, SearchFilters, Slot],
  providers: [provideSearch({ always: { previousPrice: { min: 0 } } })],
  templateUrl: './deals-page.html',
})
export class DealsPage {
  protected readonly search = injectSearch<Listing>();

  constructor() {
    describePage(() => ({
      title: 'Deals',
      description:
        'Prices that really dropped, checked against the last thirty days.',
    }));
  }
}
