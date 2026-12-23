import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RedemptionsStore } from '@marketplace/rewards/redemptions/data-access';
import { STEPS } from '../reverse-a-redemption-steps';

/** Undo an exchange that shouldn’t have happened. */
@Component({
  selector: 'rewards-reverse-a-redemption-page',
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
  templateUrl: './reverse-a-redemption-page.html',
})
export class ReverseARedemptionPage {
  private readonly store = inject(RedemptionsStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'rewards/redemptions/reverse-a-redemption',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reverse a redemption',
      description: 'Undo an exchange that shouldn’t have happened.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'reverse-a-redemption',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
