import { Component, inject } from '@angular/core';
import { PriceFloorsStore } from '@marketplace/contract-pricing/price-floors/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../request-a-floor-exception-steps';

/** Ask to go lower for one deal. */
@Component({
  selector: 'contract-pricing-request-a-floor-exception-page',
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
  templateUrl: './request-a-floor-exception-page.html',
})
export class RequestAFloorExceptionPage {
  private readonly store = inject(PriceFloorsStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/price-floors/request-a-floor-exception',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a floor exception',
      description: 'Ask to go lower for one deal.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-floor-exception', this.flow.answers()),
    );
  }
}
