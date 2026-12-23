import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CreditRiskStore } from '@marketplace/treasury/credit-risk/data-access';
import { STEPS } from '../change-a-credit-limit-steps';

/** Raise or lower what a customer may owe. */
@Component({
  selector: 'treasury-change-a-credit-limit-page',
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
  templateUrl: './change-a-credit-limit-page.html',
})
export class ChangeACreditLimitPage {
  private readonly store = inject(CreditRiskStore);

  protected readonly flow = injectFormFlow(
    'treasury/credit-risk/change-a-credit-limit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Change a credit limit',
      description: 'Raise or lower what a customer may owe.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('change-a-credit-limit', this.flow.answers()),
    );
  }
}
