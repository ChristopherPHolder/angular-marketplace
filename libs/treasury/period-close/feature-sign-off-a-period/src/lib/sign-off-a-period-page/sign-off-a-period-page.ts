import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PeriodCloseStore } from '@marketplace/treasury/period-close/data-access';
import { STEPS } from '../sign-off-a-period-steps';

/** Confirm that the month is complete. */
@Component({
  selector: 'treasury-sign-off-a-period-page',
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
  templateUrl: './sign-off-a-period-page.html',
})
export class SignOffAPeriodPage {
  private readonly store = inject(PeriodCloseStore);

  protected readonly flow = injectFormFlow(
    'treasury/period-close/sign-off-a-period',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Sign off a period',
      description: 'Confirm that the month is complete.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('sign-off-a-period', this.flow.answers()),
    );
  }
}
