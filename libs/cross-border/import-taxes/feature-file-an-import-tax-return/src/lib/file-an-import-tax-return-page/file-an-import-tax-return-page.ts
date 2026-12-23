import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ImportTaxesStore } from '@marketplace/cross-border/import-taxes/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../file-an-import-tax-return-steps';

/** One period, one country, one return. */
@Component({
  selector: 'cross-border-file-an-import-tax-return-page',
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
  templateUrl: './file-an-import-tax-return-page.html',
})
export class FileAnImportTaxReturnPage {
  private readonly store = inject(ImportTaxesStore);

  protected readonly flow = injectFormFlow(
    'cross-border/import-taxes/file-an-import-tax-return',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'File an import tax return',
      description: 'One period, one country, one return.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('file-an-import-tax-return', this.flow.answers()),
    );
  }
}
