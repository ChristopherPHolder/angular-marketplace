import { Component } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  injectSearch,
  provideSearch,
} from '@marketplace/core/search/data-access';
import { SearchFilters } from '@marketplace/core/search/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingResults } from '@marketplace/entities/listing/ui';

/** Everything that matches your search. */
@Component({
  selector: 'search-results-page',
  imports: [
    ListingResults,
    PageHeading,
    PageLayout,
    SearchFilters,
    Slot,
    TextPipe,
  ],
  providers: [provideSearch()],
  templateUrl: './results-page.html',
})
export class ResultsPage {
  protected readonly search = injectSearch<Listing>();

  constructor() {
    describePage(() => ({
      title: 'Results',
      description: 'Everything that matches your search.',
    }));
  }
}
