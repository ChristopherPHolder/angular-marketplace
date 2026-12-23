import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PurchaseCardsStore } from '@marketplace/procurement/purchase-cards/data-access';
import { STEPS } from '../request-a-card-steps';

/** For small purchases that are not worth an order. */
@Component({
  selector: 'procurement-request-a-card-page',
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
  templateUrl: './request-a-card-page.html',
})
export class RequestACardPage {
  private readonly store = inject(PurchaseCardsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'procurement/purchase-cards/request-a-card',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a card',
      description: 'For small purchases that are not worth an order.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-card', this.flow.answers(), this.userId()),
    );
  }
}
