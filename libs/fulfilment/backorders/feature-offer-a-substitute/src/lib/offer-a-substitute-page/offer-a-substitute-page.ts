import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BackordersStore } from '@marketplace/fulfilment/backorders/data-access';
import { STEPS } from '../offer-a-substitute-steps';

/** Something similar today beats the right thing next month. */
@Component({
  selector: 'fulfilment-offer-a-substitute-page',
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
  templateUrl: './offer-a-substitute-page.html',
})
export class OfferASubstitutePage {
  private readonly store = inject(BackordersStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/backorders/offer-a-substitute',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Offer a substitute',
      description: 'Something similar today beats the right thing next month.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'offer-a-substitute',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
