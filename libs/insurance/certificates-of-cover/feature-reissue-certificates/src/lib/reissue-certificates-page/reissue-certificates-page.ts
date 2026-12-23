import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CertificatesOfCoverStore } from '@marketplace/insurance/certificates-of-cover/data-access';
import { STEPS } from '../reissue-certificates-steps';

/** After a change of name, address or terms. */
@Component({
  selector: 'insurance-reissue-certificates-page',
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
  templateUrl: './reissue-certificates-page.html',
})
export class ReissueCertificatesPage {
  private readonly store = inject(CertificatesOfCoverStore);

  protected readonly flow = injectFormFlow(
    'insurance/certificates-of-cover/reissue-certificates',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reissue certificates',
      description: 'After a change of name, address or terms.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('reissue-certificates', this.flow.answers()),
    );
  }
}
