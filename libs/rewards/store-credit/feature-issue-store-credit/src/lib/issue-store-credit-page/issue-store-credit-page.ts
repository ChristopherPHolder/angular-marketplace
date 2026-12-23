import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StoreCreditStore } from '@marketplace/rewards/store-credit/data-access';
import { STEPS } from '../issue-store-credit-steps';

/** Give money back without sending it away. */
@Component({
  selector: 'rewards-issue-store-credit-page',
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
  templateUrl: './issue-store-credit-page.html',
})
export class IssueStoreCreditPage {
  private readonly store = inject(StoreCreditStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rewards/store-credit/issue-store-credit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Issue store credit',
      description: 'Give money back without sending it away.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('issue-store-credit', this.flow.answers(), this.userId()),
    );
  }
}
