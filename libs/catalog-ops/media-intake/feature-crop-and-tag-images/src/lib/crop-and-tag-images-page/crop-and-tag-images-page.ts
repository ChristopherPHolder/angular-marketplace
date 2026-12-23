import { Component, inject } from '@angular/core';
import { MediaIntakeStore } from '@marketplace/catalog-ops/media-intake/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../crop-and-tag-images-steps';

/** Trim and label pictures in one step. */
@Component({
  selector: 'catalog-ops-crop-and-tag-images-page',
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
  templateUrl: './crop-and-tag-images-page.html',
})
export class CropAndTagImagesPage {
  private readonly store = inject(MediaIntakeStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/media-intake/crop-and-tag-images',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Crop and tag images',
      description: 'Trim and label pictures in one step.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('crop-and-tag-images', this.flow.answers()),
    );
  }
}
