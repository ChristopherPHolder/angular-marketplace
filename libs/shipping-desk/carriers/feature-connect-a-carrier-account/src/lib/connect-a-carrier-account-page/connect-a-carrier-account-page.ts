import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CarriersStore } from '@marketplace/shipping-desk/carriers/data-access';
import { STEPS } from '../connect-a-carrier-account-steps';

/** Use your own rates with a carrier. */
@Component({
  selector: 'shipping-desk-connect-a-carrier-account-page',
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
  templateUrl: './connect-a-carrier-account-page.html',
})
export class ConnectACarrierAccountPage {
  private readonly store = inject(CarriersStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/carriers/connect-a-carrier-account',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Connect a carrier account',
      description: 'Use your own rates with a carrier.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('connect-a-carrier-account', this.flow.answers()),
    );
  }
}
