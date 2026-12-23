import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AssetReturnsStore } from '@marketplace/rentals/asset-returns/data-access';
import { STEPS } from '../check-in-an-asset-steps';

/** Look over the asset and close the rental. */
@Component({
  selector: 'rentals-check-in-an-asset-page',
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
  templateUrl: './check-in-an-asset-page.html',
})
export class CheckInAnAssetPage {
  private readonly store = inject(AssetReturnsStore);

  protected readonly flow = injectFormFlow(
    'rentals/asset-returns/check-in-an-asset',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Check in an asset',
      description: 'Look over the asset and close the rental.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('check-in-an-asset', this.flow.answers()),
    );
  }
}
