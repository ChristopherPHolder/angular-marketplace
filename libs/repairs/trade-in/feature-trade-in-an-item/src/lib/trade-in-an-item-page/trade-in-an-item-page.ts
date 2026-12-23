import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TradeInStore } from '@marketplace/repairs/trade-in/data-access';
import { STEPS } from '../trade-in-an-item-steps';

/** Tell us about it, and we say what it is worth to us. */
@Component({
  selector: 'repairs-trade-in-an-item-page',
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
  templateUrl: './trade-in-an-item-page.html',
})
export class TradeInAnItemPage {
  private readonly store = inject(TradeInStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'repairs/trade-in/trade-in-an-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Trade in an item',
      description: 'Tell us about it, and we say what it is worth to us.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'trade-in-an-item',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
