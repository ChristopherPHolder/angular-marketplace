import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { MyTourStore } from '@marketplace/fleet/my-tour/data-access';
import { STEPS } from '../proof-of-delivery-steps';

/** Say who took it, or where you left it. */
@Component({
  selector: 'fleet-proof-of-delivery-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './proof-of-delivery-page.html',
})
export class ProofOfDeliveryPage {
  private readonly store = inject(MyTourStore);

  protected readonly flow = injectFormFlow(
    'fleet/my-tour/proof-of-delivery',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Proof of delivery',
      description: 'Say who took it, or where you left it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('proof-of-delivery', this.flow.answers()),
    );
  }
}
