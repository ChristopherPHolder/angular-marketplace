import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccountDocumentsStore } from '@marketplace/organization/account-documents/data-access';
import { STEPS } from '../request-a-document-steps';

/** Ask for a paper you cannot find. */
@Component({
  selector: 'organization-request-a-document-page',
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
  templateUrl: './request-a-document-page.html',
})
export class RequestADocumentPage {
  private readonly store = inject(AccountDocumentsStore);

  protected readonly flow = injectFormFlow(
    'organization/account-documents/request-a-document',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a document',
      description: 'Ask for a paper you cannot find.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-document', this.flow.answers()),
    );
  }
}
