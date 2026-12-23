import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FreightStore } from '@marketplace/shipping-desk/freight/data-access';
import { STEPS } from '../request-a-freight-quote-steps';

/** Describe the load once, compare several answers. */
@Component({
  selector: 'shipping-desk-request-a-freight-quote-page',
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
  templateUrl: './request-a-freight-quote-page.html',
})
export class RequestAFreightQuotePage {
  private readonly store = inject(FreightStore);

  protected readonly flow = injectFormFlow(
    'shipping-desk/freight/request-a-freight-quote',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a freight quote',
      description: 'Describe the load once, compare several answers.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-freight-quote', this.flow.answers()),
    );
  }
}
