import { Component, inject } from '@angular/core';
import { TaxCollectionStore } from '@marketplace/commissions/tax-collection/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../file-a-marketplace-return-steps';

/** One return per country and period. */
@Component({
  selector: 'commissions-file-a-marketplace-return-page',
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
  templateUrl: './file-a-marketplace-return-page.html',
})
export class FileAMarketplaceReturnPage {
  private readonly store = inject(TaxCollectionStore);

  protected readonly flow = injectFormFlow(
    'commissions/tax-collection/file-a-marketplace-return',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'File a marketplace return',
      description: 'One return per country and period.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('file-a-marketplace-return', this.flow.answers()),
    );
  }
}
