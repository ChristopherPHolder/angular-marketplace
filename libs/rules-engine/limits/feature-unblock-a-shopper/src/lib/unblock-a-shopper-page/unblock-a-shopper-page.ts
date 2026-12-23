import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LimitsStore } from '@marketplace/rules-engine/limits/data-access';
import { STEPS } from '../unblock-a-shopper-steps';

/** Let through somebody a limit caught by mistake. */
@Component({
  selector: 'rules-engine-unblock-a-shopper-page',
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
  templateUrl: './unblock-a-shopper-page.html',
})
export class UnblockAShopperPage {
  private readonly store = inject(LimitsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'rules-engine/limits/unblock-a-shopper',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Unblock a shopper',
      description: 'Let through somebody a limit caught by mistake.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('unblock-a-shopper', this.flow.answers(), this.orderId()),
    );
  }
}
