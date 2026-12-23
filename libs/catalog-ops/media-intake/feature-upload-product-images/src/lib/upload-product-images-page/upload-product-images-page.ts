import { Component, inject, signal } from '@angular/core';
import { MediaIntakeStore } from '@marketplace/catalog-ops/media-intake/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { mediaAssetDraftFrom } from '../media-asset-draft';
import { STEPS } from '../upload-product-images-steps';

/** Add pictures to products. */
@Component({
  selector: 'catalog-ops-upload-product-images-page',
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
  templateUrl: './upload-product-images-page.html',
})
export class UploadProductImagesPage {
  private readonly store = inject(MediaIntakeStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'catalog-ops/media-intake/upload-product-images',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Upload product images',
      description: 'Add pictures to products.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = mediaAssetDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
