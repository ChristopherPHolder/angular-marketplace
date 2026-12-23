import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/fulfilment/home/data-access';
import { STEPS } from '../create-a-manual-order-steps';

/** For a phone call or a replacement that skipped checkout. */
@Component({
  selector: 'fulfilment-create-a-manual-order-page',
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
  templateUrl: './create-a-manual-order-page.html',
})
export class CreateAManualOrderPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/home/create-a-manual-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a manual order',
      description: 'For a phone call or a replacement that skipped checkout.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'create-a-manual-order',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
