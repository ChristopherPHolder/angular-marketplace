import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BuyerIntakeStore } from '@marketplace/procurement/buyer-intake/data-access';
import { STEPS } from '../route-an-intake-request-steps';

/** Pick who is best placed to handle it. */
@Component({
  selector: 'procurement-route-an-intake-request-page',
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
  templateUrl: './route-an-intake-request-page.html',
})
export class RouteAnIntakeRequestPage {
  private readonly store = inject(BuyerIntakeStore);

  protected readonly flow = injectFormFlow(
    'procurement/buyer-intake/route-an-intake-request',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Route an intake request',
      description: 'Pick who is best placed to handle it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('route-an-intake-request', this.flow.answers()),
    );
  }
}
