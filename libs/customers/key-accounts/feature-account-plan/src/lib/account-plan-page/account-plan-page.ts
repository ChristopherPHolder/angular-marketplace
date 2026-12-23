import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { KeyAccountsStore } from '@marketplace/customers/key-accounts/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../account-plan-steps';

/** One goal that is written down beats five in your head. */
@Component({
  selector: 'customers-account-plan-page',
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
  templateUrl: './account-plan-page.html',
})
export class AccountPlanPage {
  private readonly store = inject(KeyAccountsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'customers/key-accounts/account-plan',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Account plan',
      description: 'One goal that is written down beats five in your head.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('account-plan', this.flow.answers(), this.orderId()),
    );
  }
}
