import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StoreCreditStore } from '@marketplace/rewards/store-credit/data-access';
import { STEPS } from '../merge-balances-steps';

/** For somebody who ended up with two accounts. */
@Component({
  selector: 'rewards-merge-balances-page',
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
  templateUrl: './merge-balances-page.html',
})
export class MergeBalancesPage {
  private readonly store = inject(StoreCreditStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rewards/store-credit/merge-balances',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Merge balances',
      description: 'For somebody who ended up with two accounts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('merge-balances', this.flow.answers(), this.userId()),
    );
  }
}
