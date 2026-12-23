import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccountHealthStore } from '@marketplace/seller-success/account-health/data-access';
import { STEPS } from '../appeal-a-health-issue-steps';

/** Disagree? Give us the facts. */
@Component({
  selector: 'seller-success-appeal-a-health-issue-page',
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
  templateUrl: './appeal-a-health-issue-page.html',
})
export class AppealAHealthIssuePage {
  private readonly store = inject(AccountHealthStore);

  protected readonly flow = injectFormFlow(
    'seller-success/account-health/appeal-a-health-issue',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Appeal a health issue',
      description: 'Disagree? Give us the facts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('appeal-a-health-issue', this.flow.answers()),
    );
  }
}
