import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { UnsoldStore } from '@marketplace/saleroom/unsold/data-access';
import { STEPS } from '../offer-after-the-sale-steps';

/** Name your price for a lot that did not sell. */
@Component({
  selector: 'saleroom-offer-after-the-sale-page',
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
  templateUrl: './offer-after-the-sale-page.html',
})
export class OfferAfterTheSalePage {
  private readonly store = inject(UnsoldStore);

  /** What it is about, from the address: `?offerId=demo:4`. */
  readonly offerId = input<string>();

  protected readonly flow = injectFormFlow(
    'saleroom/unsold/offer-after-the-sale',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Offer after the sale',
      description: 'Name your price for a lot that did not sell.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'offer-after-the-sale',
        this.flow.answers(),
        this.offerId(),
      ),
    );
  }
}
