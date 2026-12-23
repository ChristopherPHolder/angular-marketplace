import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ExchangesStore } from '@marketplace/returns-center/exchanges/data-access';
import { STEPS } from '../ship-a-replacement-steps';

/** Send before the old one is back, where trust allows. */
@Component({
  selector: 'returns-center-ship-a-replacement-page',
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
  templateUrl: './ship-a-replacement-page.html',
})
export class ShipAReplacementPage {
  private readonly store = inject(ExchangesStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'returns-center/exchanges/ship-a-replacement',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ship a replacement',
      description: 'Send before the old one is back, where trust allows.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'ship-a-replacement',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
