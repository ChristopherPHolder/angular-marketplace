import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DealDeskStore } from '@marketplace/quoting/deal-desk/data-access';
import { STEPS } from '../submit-a-deal-steps';

/** Ask for terms outside the usual rules. */
@Component({
  selector: 'quoting-submit-a-deal-page',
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
  templateUrl: './submit-a-deal-page.html',
})
export class SubmitADealPage {
  private readonly store = inject(DealDeskStore);

  protected readonly flow = injectFormFlow(
    'quoting/deal-desk/submit-a-deal',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Submit a deal',
      description: 'Ask for terms outside the usual rules.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('submit-a-deal', this.flow.answers()),
    );
  }
}
