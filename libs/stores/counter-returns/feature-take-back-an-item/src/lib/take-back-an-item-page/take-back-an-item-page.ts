import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CounterReturnsStore } from '@marketplace/stores/counter-returns/data-access';
import { STEPS } from '../take-back-an-item-steps';

/** Look at the item together with the person who brought it. */
@Component({
  selector: 'stores-take-back-an-item-page',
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
  templateUrl: './take-back-an-item-page.html',
})
export class TakeBackAnItemPage {
  private readonly store = inject(CounterReturnsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'stores/counter-returns/take-back-an-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Take back an item',
      description: 'Look at the item together with the person who brought it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('take-back-an-item', this.flow.answers(), this.orderId()),
    );
  }
}
