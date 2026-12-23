import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DealerFinanceStore } from '@marketplace/wholesale/dealer-finance/data-access';
import { STEPS } from '../request-a-credit-extension-steps';

/** Say how much more room you need and for how long. */
@Component({
  selector: 'wholesale-request-a-credit-extension-page',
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
  templateUrl: './request-a-credit-extension-page.html',
})
export class RequestACreditExtensionPage {
  private readonly store = inject(DealerFinanceStore);

  protected readonly flow = injectFormFlow(
    'wholesale/dealer-finance/request-a-credit-extension',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a credit extension',
      description: 'Say how much more room you need and for how long.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-credit-extension', this.flow.answers()),
    );
  }
}
