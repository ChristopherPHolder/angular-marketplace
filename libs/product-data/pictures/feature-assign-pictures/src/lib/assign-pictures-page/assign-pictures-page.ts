import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PicturesStore } from '@marketplace/product-data/pictures/data-access';
import { STEPS } from '../assign-pictures-steps';

/** A plain background and good light sell best. */
@Component({
  selector: 'product-data-assign-pictures-page',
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
  templateUrl: './assign-pictures-page.html',
})
export class AssignPicturesPage {
  private readonly store = inject(PicturesStore);

  protected readonly flow = injectFormFlow(
    'product-data/pictures/assign-pictures',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign pictures',
      description: 'A plain background and good light sell best.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-pictures', this.flow.answers()),
    );
  }
}
