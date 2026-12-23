import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ScanningStore } from '@marketplace/documents/scanning/data-access';
import { STEPS } from '../scan-papers-steps';

/** Take a picture or send a file, several at once is fine. */
@Component({
  selector: 'documents-scan-papers-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './scan-papers-page.html',
})
export class ScanPapersPage {
  private readonly store = inject(ScanningStore);

  protected readonly flow = injectFormFlow(
    'documents/scanning/scan-papers',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Scan papers',
      description: 'Take a picture or send a file, several at once is fine.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('scan-papers', this.flow.answers()),
    );
  }
}
