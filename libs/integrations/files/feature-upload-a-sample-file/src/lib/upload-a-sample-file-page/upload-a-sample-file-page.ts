import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FilesStore } from '@marketplace/integrations/files/data-access';
import { STEPS } from '../upload-a-sample-file-steps';

/** Show us what your file looks like. */
@Component({
  selector: 'integrations-upload-a-sample-file-page',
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
  templateUrl: './upload-a-sample-file-page.html',
})
export class UploadASampleFilePage {
  private readonly store = inject(FilesStore);

  protected readonly flow = injectFormFlow(
    'integrations/files/upload-a-sample-file',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Upload a sample file',
      description: 'Show us what your file looks like.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('upload-a-sample-file', this.flow.answers()),
    );
  }
}
