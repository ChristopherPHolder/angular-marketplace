import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/treasury/home/data-access';
import { STEPS } from '../open-a-bank-account-steps';

/** Ask for a new account at one of our banks. */
@Component({
  selector: 'treasury-open-a-bank-account-page',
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
  templateUrl: './open-a-bank-account-page.html',
})
export class OpenABankAccountPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'treasury/home/open-a-bank-account',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Open a bank account',
      description: 'Ask for a new account at one of our banks.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('open-a-bank-account', this.flow.answers()),
    );
  }
}
