import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PackingStore } from '@marketplace/warehouse/packing/data-access';
import { STEPS } from '../pack-an-order-steps';

/** Check every line before you close the box. */
@Component({
  selector: 'warehouse-pack-an-order-page',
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
  templateUrl: './pack-an-order-page.html',
})
export class PackAnOrderPage {
  private readonly store = inject(PackingStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'warehouse/packing/pack-an-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Pack an order',
      description: 'Check every line before you close the box.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('pack-an-order', this.flow.answers(), this.orderId()),
    );
  }
}
