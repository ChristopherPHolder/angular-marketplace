import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/fulfilment/home/data-access';
import { STEPS } from '../reassign-orders-in-bulk-steps';

/** Shift work when one place is snowed under. */
@Component({
  selector: 'fulfilment-reassign-orders-in-bulk-page',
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
  templateUrl: './reassign-orders-in-bulk-page.html',
})
export class ReassignOrdersInBulkPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/home/reassign-orders-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reassign orders in bulk',
      description: 'Shift work when one place is snowed under.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'reassign-orders-in-bulk',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
