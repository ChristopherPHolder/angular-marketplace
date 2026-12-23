import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmissionsStore } from '@marketplace/sustainability/emissions/data-access';
import { STEPS } from '../upload-a-utility-bill-steps';

/** A bill is the best proof of what was used. */
@Component({
  selector: 'sustainability-upload-a-utility-bill-page',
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
  templateUrl: './upload-a-utility-bill-page.html',
})
export class UploadAUtilityBillPage {
  private readonly store = inject(EmissionsStore);

  protected readonly flow = injectFormFlow(
    'sustainability/emissions/upload-a-utility-bill',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Upload a utility bill',
      description: 'A bill is the best proof of what was used.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('upload-a-utility-bill', this.flow.answers()),
    );
  }
}
