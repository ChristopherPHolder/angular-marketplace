import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EarningRulesStore } from '@marketplace/rewards/earning-rules/data-access';
import { STEPS } from '../create-an-earning-rule-steps';

/** Reward the behaviour you want to see again. */
@Component({
  selector: 'rewards-create-an-earning-rule-page',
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
  templateUrl: './create-an-earning-rule-page.html',
})
export class CreateAnEarningRulePage {
  private readonly store = inject(EarningRulesStore);

  protected readonly flow = injectFormFlow(
    'rewards/earning-rules/create-an-earning-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create an earning rule',
      description: 'Reward the behaviour you want to see again.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('create-an-earning-rule', this.flow.answers()),
    );
  }
}
