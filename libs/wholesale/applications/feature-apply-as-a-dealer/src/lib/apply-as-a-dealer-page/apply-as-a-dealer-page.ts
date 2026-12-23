import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ApplicationsStore } from '@marketplace/wholesale/applications/data-access';
import { STEPS } from '../apply-as-a-dealer-steps';

/** Tell us about your business, and we check it. */
@Component({
  selector: 'wholesale-apply-as-a-dealer-page',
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
  templateUrl: './apply-as-a-dealer-page.html',
})
export class ApplyAsADealerPage {
  private readonly store = inject(ApplicationsStore);

  protected readonly flow = injectFormFlow(
    'wholesale/applications/apply-as-a-dealer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Apply as a dealer',
      description: 'Tell us about your business, and we check it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('apply-as-a-dealer', this.flow.answers()),
    );
  }
}
