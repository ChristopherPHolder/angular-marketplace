import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DepositsStore } from '@marketplace/rentals/deposits/data-access';
import { STEPS } from '../take-a-deposit-steps';

/** Secure a rental before the keys leave the desk. */
@Component({
  selector: 'rentals-take-a-deposit-page',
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
  templateUrl: './take-a-deposit-page.html',
})
export class TakeADepositPage {
  private readonly store = inject(DepositsStore);

  protected readonly flow = injectFormFlow(
    'rentals/deposits/take-a-deposit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Take a deposit',
      description: 'Secure a rental before the keys leave the desk.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('take-a-deposit', this.flow.answers()),
    );
  }
}
