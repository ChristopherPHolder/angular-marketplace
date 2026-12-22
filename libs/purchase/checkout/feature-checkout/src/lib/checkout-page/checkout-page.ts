import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import { STEPS } from '../checkout-steps';

/** Three short steps, and it is yours. */
@Component({
  selector: 'purchase-checkout-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  template: `<core-page-layout
    page="purchase/checkout/checkout"
    [context]="{ orderId: orderId() ?? '' }"
  >
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Checkout"
        intro="Three short steps, and it is yours."
      />
      @if (flow.isDone()) {
        <core-form-success
          heading="Thank you. Your order is in, and the seller knows."
          (again)="flow.startAgain()"
        >
        </core-form-success>
      } @else {
        <core-form-flow [flow]="flow" submitLabel="Pay now" (sent)="send()" />
      }
    </ng-template>
  </core-page-layout>`,
  styles: `
    core-form-flow {
      display: block;
      max-inline-size: 42rem;
    }
  `,
})
export class CheckoutPage {
  private readonly store = inject(CheckoutStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow('purchase/checkout/checkout', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Checkout',
      description: 'Three short steps, and it is yours.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('checkout', this.flow.answers(), this.orderId()),
    );
  }
}
