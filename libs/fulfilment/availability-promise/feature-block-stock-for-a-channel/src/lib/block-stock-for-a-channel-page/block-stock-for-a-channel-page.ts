import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AvailabilityPromiseStore } from '@marketplace/fulfilment/availability-promise/data-access';
import { STEPS } from '../block-stock-for-a-channel-steps';

/** Reserve pieces for a launch or a partner. */
@Component({
  selector: 'fulfilment-block-stock-for-a-channel-page',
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
  templateUrl: './block-stock-for-a-channel-page.html',
})
export class BlockStockForAChannelPage {
  private readonly store = inject(AvailabilityPromiseStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/availability-promise/block-stock-for-a-channel',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Block stock for a channel',
      description: 'Reserve pieces for a launch or a partner.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'block-stock-for-a-channel',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
