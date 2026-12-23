import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { GoodwillStore } from '@marketplace/customers/goodwill/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../offer-goodwill-steps';

/** Say sorry first. The voucher comes second. */
@Component({
  selector: 'customers-offer-goodwill-page',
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
  templateUrl: './offer-goodwill-page.html',
})
export class OfferGoodwillPage {
  private readonly store = inject(GoodwillStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'customers/goodwill/offer-goodwill',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Offer goodwill',
      description: 'Say sorry first. The voucher comes second.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('offer-goodwill', this.flow.answers(), this.userId()),
    );
  }
}
