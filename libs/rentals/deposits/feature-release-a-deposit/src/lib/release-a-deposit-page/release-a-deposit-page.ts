import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DepositsStore } from '@marketplace/rentals/deposits/data-access';
import { STEPS } from '../release-a-deposit-steps';

/** Give back all of it, or keep a part and say why. */
@Component({
  selector: 'rentals-release-a-deposit-page',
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
  templateUrl: './release-a-deposit-page.html',
})
export class ReleaseADepositPage {
  private readonly store = inject(DepositsStore);

  protected readonly flow = injectFormFlow(
    'rentals/deposits/release-a-deposit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Release a deposit',
      description: 'Give back all of it, or keep a part and say why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('release-a-deposit', this.flow.answers()),
    );
  }
}
