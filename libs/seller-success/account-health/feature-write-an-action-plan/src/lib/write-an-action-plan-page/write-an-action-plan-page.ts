import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccountHealthStore } from '@marketplace/seller-success/account-health/data-access';
import { STEPS } from '../write-an-action-plan-steps';

/** Show how you will stop it happening again. */
@Component({
  selector: 'seller-success-write-an-action-plan-page',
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
  templateUrl: './write-an-action-plan-page.html',
})
export class WriteAnActionPlanPage {
  private readonly store = inject(AccountHealthStore);

  protected readonly flow = injectFormFlow(
    'seller-success/account-health/write-an-action-plan',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write an action plan',
      description: 'Show how you will stop it happening again.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('write-an-action-plan', this.flow.answers()),
    );
  }
}
