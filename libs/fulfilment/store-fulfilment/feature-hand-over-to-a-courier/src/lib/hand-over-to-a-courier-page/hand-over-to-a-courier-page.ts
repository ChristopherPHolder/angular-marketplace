import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StoreFulfilmentStore } from '@marketplace/fulfilment/store-fulfilment/data-access';
import { STEPS } from '../hand-over-to-a-courier-steps';

/** Record who took the parcel and when. */
@Component({
  selector: 'fulfilment-hand-over-to-a-courier-page',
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
  templateUrl: './hand-over-to-a-courier-page.html',
})
export class HandOverToACourierPage {
  private readonly store = inject(StoreFulfilmentStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/store-fulfilment/hand-over-to-a-courier',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Hand over to a courier',
      description: 'Record who took the parcel and when.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'hand-over-to-a-courier',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
