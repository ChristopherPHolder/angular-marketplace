import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CreditRiskStore } from '@marketplace/treasury/credit-risk/data-access';
import { STEPS } from '../assess-credit-steps';

/** Look at a customer before giving them credit. */
@Component({
  selector: 'treasury-assess-credit-page',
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
  templateUrl: './assess-credit-page.html',
})
export class AssessCreditPage {
  private readonly store = inject(CreditRiskStore);

  protected readonly flow = injectFormFlow(
    'treasury/credit-risk/assess-credit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assess credit',
      description: 'Look at a customer before giving them credit.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assess-credit', this.flow.answers()),
    );
  }
}
