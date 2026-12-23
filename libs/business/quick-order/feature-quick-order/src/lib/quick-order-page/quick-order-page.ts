import { Component, inject, input } from '@angular/core';
import { QuickOrderStore } from '@marketplace/business/quick-order/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { STEPS } from '../quick-order-steps';

/** Paste numbers and amounts, one line each. */
@Component({
  selector: 'business-quick-order-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './quick-order-page.html',
})
export class QuickOrderPage {
  private readonly store = inject(QuickOrderStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'business/quick-order/quick-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Quick order',
      description: 'Paste numbers and amounts, one line each.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('quick-order', this.flow.answers(), this.listingId()),
    );
  }
}
