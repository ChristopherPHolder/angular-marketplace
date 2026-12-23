import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PreordersStore } from '@marketplace/fulfilment/preorders/data-access';
import { STEPS } from '../open-a-preorder-steps';

/** Sell ahead, without promising more than will come. */
@Component({
  selector: 'fulfilment-open-a-preorder-page',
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
  templateUrl: './open-a-preorder-page.html',
})
export class OpenAPreorderPage {
  private readonly store = inject(PreordersStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/preorders/open-a-preorder',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Open a preorder',
      description: 'Sell ahead, without promising more than will come.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('open-a-preorder', this.flow.answers(), this.orderId()),
    );
  }
}
