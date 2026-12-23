import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { WinBackStore } from '@marketplace/customers/win-back/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../win-a-customer-back-steps';

/** Say something true and personal, not a mass offer. */
@Component({
  selector: 'customers-win-a-customer-back-page',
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
  templateUrl: './win-a-customer-back-page.html',
})
export class WinACustomerBackPage {
  private readonly store = inject(WinBackStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'customers/win-back/win-a-customer-back',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Win a customer back',
      description: 'Say something true and personal, not a mass offer.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'win-a-customer-back',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
