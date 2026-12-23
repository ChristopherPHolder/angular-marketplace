import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BiddersStore } from '@marketplace/saleroom/bidders/data-access';
import { STEPS } from '../register-to-bid-steps';

/** Register once for each sale. */
@Component({
  selector: 'saleroom-register-to-bid-page',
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
  templateUrl: './register-to-bid-page.html',
})
export class RegisterToBidPage {
  private readonly store = inject(BiddersStore);

  protected readonly flow = injectFormFlow(
    'saleroom/bidders/register-to-bid',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Register to bid',
      description: 'Register once for each sale.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('register-to-bid', this.flow.answers()),
    );
  }
}
