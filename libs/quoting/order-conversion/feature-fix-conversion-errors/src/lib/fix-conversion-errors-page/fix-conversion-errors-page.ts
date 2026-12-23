import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { OrderConversionStore } from '@marketplace/quoting/order-conversion/data-access';
import { STEPS } from '../fix-conversion-errors-steps';

/** Correct what stopped an order. */
@Component({
  selector: 'quoting-fix-conversion-errors-page',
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
  templateUrl: './fix-conversion-errors-page.html',
})
export class FixConversionErrorsPage {
  private readonly store = inject(OrderConversionStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'quoting/order-conversion/fix-conversion-errors',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Fix conversion errors',
      description: 'Correct what stopped an order.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'fix-conversion-errors',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
