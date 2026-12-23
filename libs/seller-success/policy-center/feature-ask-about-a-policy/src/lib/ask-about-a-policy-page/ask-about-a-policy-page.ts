import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PolicyCenterStore } from '@marketplace/seller-success/policy-center/data-access';
import { STEPS } from '../ask-about-a-policy-steps';

/** Not sure what a rule means for you? */
@Component({
  selector: 'seller-success-ask-about-a-policy-page',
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
  templateUrl: './ask-about-a-policy-page.html',
})
export class AskAboutAPolicyPage {
  private readonly store = inject(PolicyCenterStore);

  protected readonly flow = injectFormFlow(
    'seller-success/policy-center/ask-about-a-policy',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ask about a policy',
      description: 'Not sure what a rule means for you?',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('ask-about-a-policy', this.flow.answers()),
    );
  }
}
