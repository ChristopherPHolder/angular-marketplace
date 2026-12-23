import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CertificatesOfCoverStore } from '@marketplace/insurance/certificates-of-cover/data-access';
import { STEPS } from '../issue-a-certificate-steps';

/** A paper for a landlord, a fair or a border. */
@Component({
  selector: 'insurance-issue-a-certificate-page',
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
  templateUrl: './issue-a-certificate-page.html',
})
export class IssueACertificatePage {
  private readonly store = inject(CertificatesOfCoverStore);

  protected readonly flow = injectFormFlow(
    'insurance/certificates-of-cover/issue-a-certificate',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Issue a certificate',
      description: 'A paper for a landlord, a fair or a border.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('issue-a-certificate', this.flow.answers()),
    );
  }
}
