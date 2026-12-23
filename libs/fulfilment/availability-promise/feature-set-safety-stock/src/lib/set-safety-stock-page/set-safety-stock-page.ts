import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AvailabilityPromiseStore } from '@marketplace/fulfilment/availability-promise/data-access';
import { STEPS } from '../set-safety-stock-steps';

/** Keep a little aside against miscounts. */
@Component({
  selector: 'fulfilment-set-safety-stock-page',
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
  templateUrl: './set-safety-stock-page.html',
})
export class SetSafetyStockPage {
  private readonly store = inject(AvailabilityPromiseStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/availability-promise/set-safety-stock',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set safety stock',
      description: 'Keep a little aside against miscounts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-safety-stock', this.flow.answers(), this.orderId()),
    );
  }
}
