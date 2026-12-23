import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/organization/home/data-access';
import { STEPS } from '../merge-two-accounts-steps';

/** Join duplicates so history stays together. */
@Component({
  selector: 'organization-merge-two-accounts-page',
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
  templateUrl: './merge-two-accounts-page.html',
})
export class MergeTwoAccountsPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'organization/home/merge-two-accounts',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Merge two accounts',
      description: 'Join duplicates so history stays together.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('merge-two-accounts', this.flow.answers(), this.userId()),
    );
  }
}
