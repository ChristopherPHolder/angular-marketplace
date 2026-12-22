import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { QueryStore } from '@marketplace/search/query/data-access';
import { STEPS } from '../advanced-search-steps';

/** Say exactly what you want, and leave out what doesn't matter. */
@Component({
  selector: 'search-advanced-search-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './advanced-search-page.html',
})
export class AdvancedSearchPage {
  private readonly store = inject(QueryStore);

  protected readonly flow = injectFormFlow(
    'search/query/advanced-search',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Advanced search',
      description:
        'Say exactly what you want, and leave out what doesn’t matter.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('advanced-search', this.flow.answers()),
    );
  }
}
