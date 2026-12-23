import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PackagingFootprintStore } from '@marketplace/sustainability/packaging-footprint/data-access';
import { STEPS } from '../file-a-packaging-return-steps';

/** The yearly statement to the authorities. */
@Component({
  selector: 'sustainability-file-a-packaging-return-page',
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
  templateUrl: './file-a-packaging-return-page.html',
})
export class FileAPackagingReturnPage {
  private readonly store = inject(PackagingFootprintStore);

  protected readonly flow = injectFormFlow(
    'sustainability/packaging-footprint/file-a-packaging-return',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'File a packaging return',
      description: 'The yearly statement to the authorities.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('file-a-packaging-return', this.flow.answers()),
    );
  }
}
