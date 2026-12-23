import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SynonymsStore } from '@marketplace/merchandising/synonyms/data-access';
import { STEPS } from '../redirect-a-search-term-steps';

/** Send a word straight to a page instead of a list. */
@Component({
  selector: 'merchandising-redirect-a-search-term-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './redirect-a-search-term-page.html',
})
export class RedirectASearchTermPage {
  private readonly store = inject(SynonymsStore);

  protected readonly flow = injectFormFlow(
    'merchandising/synonyms/redirect-a-search-term',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Redirect a search term',
      description: 'Send a word straight to a page instead of a list.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('redirect-a-search-term', this.flow.answers()),
    );
  }
}
