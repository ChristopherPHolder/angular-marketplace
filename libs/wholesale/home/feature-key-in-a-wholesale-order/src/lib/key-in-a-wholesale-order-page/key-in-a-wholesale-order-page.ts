import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/wholesale/home/data-access';
import { STEPS } from '../key-in-a-wholesale-order-steps';

/** For orders that arrive by phone or at a fair. */
@Component({
  selector: 'wholesale-key-in-a-wholesale-order-page',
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
  templateUrl: './key-in-a-wholesale-order-page.html',
})
export class KeyInAWholesaleOrderPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'wholesale/home/key-in-a-wholesale-order',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Key in a wholesale order',
      description: 'For orders that arrive by phone or at a fair.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'key-in-a-wholesale-order',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
