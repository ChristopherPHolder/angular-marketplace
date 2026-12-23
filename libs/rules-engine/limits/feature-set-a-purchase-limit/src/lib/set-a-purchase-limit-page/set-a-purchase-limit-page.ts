import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LimitsStore } from '@marketplace/rules-engine/limits/data-access';
import { STEPS } from '../set-a-purchase-limit-steps';

/** Keep scarce goods from going to one buyer. */
@Component({
  selector: 'rules-engine-set-a-purchase-limit-page',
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
  templateUrl: './set-a-purchase-limit-page.html',
})
export class SetAPurchaseLimitPage {
  private readonly store = inject(LimitsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'rules-engine/limits/set-a-purchase-limit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set a purchase limit',
      description: 'Keep scarce goods from going to one buyer.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'set-a-purchase-limit',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
