import { Component, inject, input } from '@angular/core';
import { HomeStore } from '@marketplace/catalog-ops/home/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../upload-products-steps';

/** Add many products from one file. */
@Component({
  selector: 'catalog-ops-upload-products-page',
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
  templateUrl: './upload-products-page.html',
})
export class UploadProductsPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'catalog-ops/home/upload-products',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Upload products',
      description: 'Add many products from one file.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('upload-products', this.flow.answers(), this.listingId()),
    );
  }
}
