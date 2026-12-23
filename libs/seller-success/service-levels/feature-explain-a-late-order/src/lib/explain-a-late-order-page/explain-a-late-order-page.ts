import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ServiceLevelsStore } from '@marketplace/seller-success/service-levels/data-access';
import { STEPS } from '../explain-a-late-order-steps';

/** Tell us why an order was late. */
@Component({
  selector: 'seller-success-explain-a-late-order-page',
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
  templateUrl: './explain-a-late-order-page.html',
})
export class ExplainALateOrderPage {
  private readonly store = inject(ServiceLevelsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'seller-success/service-levels/explain-a-late-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Explain a late order',
      description: 'Tell us why an order was late.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'explain-a-late-order',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
