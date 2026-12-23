import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/rewards/home/data-access';
import { STEPS } from '../credit-points-by-hand-steps';

/** Make good on something the system missed. */
@Component({
  selector: 'rewards-credit-points-by-hand-page',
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
  templateUrl: './credit-points-by-hand-page.html',
})
export class CreditPointsByHandPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rewards/home/credit-points-by-hand',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Credit points by hand',
      description: 'Make good on something the system missed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'credit-points-by-hand',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
