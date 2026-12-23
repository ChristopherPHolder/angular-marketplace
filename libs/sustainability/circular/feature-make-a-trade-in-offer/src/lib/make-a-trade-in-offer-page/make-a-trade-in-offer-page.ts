import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CircularStore } from '@marketplace/sustainability/circular/data-access';
import { STEPS } from '../make-a-trade-in-offer-steps';

/** Put a price on something a customer wants to give back. */
@Component({
  selector: 'sustainability-make-a-trade-in-offer-page',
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
  templateUrl: './make-a-trade-in-offer-page.html',
})
export class MakeATradeInOfferPage {
  private readonly store = inject(CircularStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'sustainability/circular/make-a-trade-in-offer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Make a trade-in offer',
      description: 'Put a price on something a customer wants to give back.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'make-a-trade-in-offer',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
