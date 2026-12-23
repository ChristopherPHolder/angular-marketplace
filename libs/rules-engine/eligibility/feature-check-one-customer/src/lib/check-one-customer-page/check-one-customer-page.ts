import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EligibilityStore } from '@marketplace/rules-engine/eligibility/data-access';
import { STEPS } from '../check-one-customer-steps';

/** See why somebody was let in or turned away. */
@Component({
  selector: 'rules-engine-check-one-customer-page',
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
  templateUrl: './check-one-customer-page.html',
})
export class CheckOneCustomerPage {
  private readonly store = inject(EligibilityStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rules-engine/eligibility/check-one-customer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Check one customer',
      description: 'See why somebody was let in or turned away.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('check-one-customer', this.flow.answers(), this.userId()),
    );
  }
}
