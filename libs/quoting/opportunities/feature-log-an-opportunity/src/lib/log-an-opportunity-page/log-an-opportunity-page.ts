import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { OpportunitiesStore } from '@marketplace/quoting/opportunities/data-access';
import { STEPS } from '../log-an-opportunity-steps';

/** Write down a lead before it gets lost. */
@Component({
  selector: 'quoting-log-an-opportunity-page',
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
  templateUrl: './log-an-opportunity-page.html',
})
export class LogAnOpportunityPage {
  private readonly store = inject(OpportunitiesStore);

  protected readonly flow = injectFormFlow(
    'quoting/opportunities/log-an-opportunity',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Log an opportunity',
      description: 'Write down a lead before it gets lost.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('log-an-opportunity', this.flow.answers()),
    );
  }
}
