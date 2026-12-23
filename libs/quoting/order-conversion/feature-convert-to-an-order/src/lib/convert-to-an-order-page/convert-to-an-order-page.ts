import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { OrderConversionStore } from '@marketplace/quoting/order-conversion/data-access';
import { STEPS } from '../convert-to-an-order-steps';

/** Turn the accepted offer into something to deliver. */
@Component({
  selector: 'quoting-convert-to-an-order-page',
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
  templateUrl: './convert-to-an-order-page.html',
})
export class ConvertToAnOrderPage {
  private readonly store = inject(OrderConversionStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'quoting/order-conversion/convert-to-an-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Convert to an order',
      description: 'Turn the accepted offer into something to deliver.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'convert-to-an-order',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
