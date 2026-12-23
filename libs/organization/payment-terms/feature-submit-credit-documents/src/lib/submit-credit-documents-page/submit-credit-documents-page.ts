import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PaymentTermsStore } from '@marketplace/organization/payment-terms/data-access';
import { STEPS } from '../submit-credit-documents-steps';

/** Send what we need to grant credit. */
@Component({
  selector: 'organization-submit-credit-documents-page',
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
  templateUrl: './submit-credit-documents-page.html',
})
export class SubmitCreditDocumentsPage {
  private readonly store = inject(PaymentTermsStore);

  protected readonly flow = injectFormFlow(
    'organization/payment-terms/submit-credit-documents',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Submit credit documents',
      description: 'Send what we need to grant credit.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('submit-credit-documents', this.flow.answers()),
    );
  }
}
