import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccountRiskStore } from '@marketplace/trust-safety/account-risk/data-access';
import { STEPS } from '../restrict-an-account-steps';

/** Limit only as much as the risk asks for. */
@Component({
  selector: 'trust-safety-restrict-an-account-page',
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
  templateUrl: './restrict-an-account-page.html',
})
export class RestrictAnAccountPage {
  private readonly store = inject(AccountRiskStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'trust-safety/account-risk/restrict-an-account',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Restrict an account',
      description: 'Limit only as much as the risk asks for.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'restrict-an-account',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
