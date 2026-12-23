import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { CounterStore } from '@marketplace/stores/counter/data-access';
import { STEPS } from '../take-a-payment-steps';

/** Say the total out loud before you take it. */
@Component({
  selector: 'stores-take-a-payment-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './take-a-payment-page.html',
})
export class TakeAPaymentPage {
  private readonly store = inject(CounterStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'stores/counter/take-a-payment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Take a payment',
      description: 'Say the total out loud before you take it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('take-a-payment', this.flow.answers(), this.orderId()),
    );
  }
}
