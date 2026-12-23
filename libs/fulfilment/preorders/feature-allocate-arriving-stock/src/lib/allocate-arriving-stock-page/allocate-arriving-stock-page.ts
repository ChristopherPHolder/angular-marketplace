import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PreordersStore } from '@marketplace/fulfilment/preorders/data-access';
import { STEPS } from '../allocate-arriving-stock-steps';

/** Decide who is served first when the truck is short. */
@Component({
  selector: 'fulfilment-allocate-arriving-stock-page',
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
  templateUrl: './allocate-arriving-stock-page.html',
})
export class AllocateArrivingStockPage {
  private readonly store = inject(PreordersStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/preorders/allocate-arriving-stock',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Allocate arriving stock',
      description: 'Decide who is served first when the truck is short.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'allocate-arriving-stock',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
