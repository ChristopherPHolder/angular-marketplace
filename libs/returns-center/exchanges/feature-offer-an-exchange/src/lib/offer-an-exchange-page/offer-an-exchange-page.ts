import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ExchangesStore } from '@marketplace/returns-center/exchanges/data-access';
import { STEPS } from '../offer-an-exchange-steps';

/** Keep the sale by offering the right size or colour. */
@Component({
  selector: 'returns-center-offer-an-exchange-page',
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
  templateUrl: './offer-an-exchange-page.html',
})
export class OfferAnExchangePage {
  private readonly store = inject(ExchangesStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'returns-center/exchanges/offer-an-exchange',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Offer an exchange',
      description: 'Keep the sale by offering the right size or colour.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('offer-an-exchange', this.flow.answers(), this.orderId()),
    );
  }
}
