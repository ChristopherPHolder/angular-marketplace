import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PickupNetworkStore } from '@marketplace/fulfilment/pickup-network/data-access';
import { STEPS } from '../register-a-pickup-point-steps';

/** Turn a shop counter into a collection point. */
@Component({
  selector: 'fulfilment-register-a-pickup-point-page',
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
  templateUrl: './register-a-pickup-point-page.html',
})
export class RegisterAPickupPointPage {
  private readonly store = inject(PickupNetworkStore);

  protected readonly flow = injectFormFlow(
    'fulfilment/pickup-network/register-a-pickup-point',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Register a pickup point',
      description: 'Turn a shop counter into a collection point.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('register-a-pickup-point', this.flow.answers()),
    );
  }
}
