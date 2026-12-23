import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HostedCatalogsStore } from '@marketplace/procurement/hosted-catalogs/data-access';
import { STEPS } from '../upload-a-catalog-steps';

/** A spreadsheet or catalog file with one row for each product. */
@Component({
  selector: 'procurement-upload-a-catalog-page',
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
  templateUrl: './upload-a-catalog-page.html',
})
export class UploadACatalogPage {
  private readonly store = inject(HostedCatalogsStore);

  protected readonly flow = injectFormFlow(
    'procurement/hosted-catalogs/upload-a-catalog',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Upload a catalog',
      description:
        'A spreadsheet or catalog file with one row for each product.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('upload-a-catalog', this.flow.answers()),
    );
  }
}
