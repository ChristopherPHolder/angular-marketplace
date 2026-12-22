import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { GuidedSearchStore } from '@marketplace/search/guided-search/data-access';
import { STEPS } from '../help-me-choose-steps';

/** Five questions, and you have a shortlist. */
@Component({
  selector: 'search-help-me-choose-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './help-me-choose-page.html',
})
export class HelpMeChoosePage {
  private readonly store = inject(GuidedSearchStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'search/guided-search/help-me-choose',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Help me choose',
      description: 'Five questions, and you have a shortlist.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('help-me-choose', this.flow.answers(), this.listingId()),
    );
  }
}
