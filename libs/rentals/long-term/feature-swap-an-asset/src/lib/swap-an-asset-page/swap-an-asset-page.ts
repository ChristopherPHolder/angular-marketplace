import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LongTermStore } from '@marketplace/rentals/long-term/data-access';
import { STEPS } from '../swap-an-asset-steps';

/** Replace the asset in a running agreement with another one. */
@Component({
  selector: 'rentals-swap-an-asset-page',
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
  templateUrl: './swap-an-asset-page.html',
})
export class SwapAnAssetPage {
  private readonly store = inject(LongTermStore);

  protected readonly flow = injectFormFlow(
    'rentals/long-term/swap-an-asset',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Swap an asset',
      description: 'Replace the asset in a running agreement with another one.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('swap-an-asset', this.flow.answers()),
    );
  }
}
