import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import { STEPS } from '../guest-checkout-steps';

/** No account needed. We only use your e-mail address for this order. */
@Component({
  selector: 'purchase-guest-checkout-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  template: `<core-page-layout
    page="purchase/checkout/guest-checkout"
    [context]="{ orderId: orderId() ?? '' }"
  >
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Guest checkout"
        intro="No account needed. We only use your e-mail address for this order."
      />
      @if (flow.isDone()) {
        <core-form-success
          heading="Thank you. We sent the confirmation to your e-mail address."
          (again)="flow.startAgain()"
        >
        </core-form-success>
      } @else {
        <core-form-flow
          [flow]="flow"
          submitLabel="Pay as a guest"
          (sent)="send()"
        />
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
export class GuestCheckoutPage {
  private readonly store = inject(CheckoutStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'purchase/checkout/guest-checkout',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Guest checkout',
      description:
        'No account needed. We only use your e-mail address for this order.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('guest-checkout', this.flow.answers(), this.orderId()),
    );
  }
}
