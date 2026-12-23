import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/recurring/home/data-access';
import { STEPS } from '../change-a-subscription-in-bulk-steps';

/** Change many subscriptions at once. */
@Component({
  selector: 'recurring-change-a-subscription-in-bulk-page',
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
  templateUrl: './change-a-subscription-in-bulk-page.html',
})
export class ChangeASubscriptionInBulkPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'recurring/home/change-a-subscription-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Change a subscription in bulk',
      description: 'Change many subscriptions at once.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('change-a-subscription-in-bulk', this.flow.answers()),
    );
  }
}
