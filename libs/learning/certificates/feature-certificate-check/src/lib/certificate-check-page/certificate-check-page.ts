import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CertificatesStore } from '@marketplace/learning/certificates/data-access';
import { STEPS } from '../certificate-check-steps';

/** Type the number on a certificate to see that it is real. */
@Component({
  selector: 'learning-certificate-check-page',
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
  templateUrl: './certificate-check-page.html',
})
export class CertificateCheckPage {
  private readonly store = inject(CertificatesStore);

  protected readonly flow = injectFormFlow(
    'learning/certificates/certificate-check',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Certificate check',
      description: 'Type the number on a certificate to see that it is real.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('certificate-check', this.flow.answers()),
    );
  }
}
