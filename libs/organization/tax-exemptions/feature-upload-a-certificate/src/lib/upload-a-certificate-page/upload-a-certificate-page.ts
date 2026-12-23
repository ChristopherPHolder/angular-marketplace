import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { TaxExemptionsStore } from '@marketplace/organization/tax-exemptions/data-access';
import { certificateDraftFrom } from '../certificate-draft';
import { STEPS } from '../upload-a-certificate-steps';

/** Add a new exemption proof. */
@Component({
  selector: 'organization-upload-a-certificate-page',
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
  templateUrl: './upload-a-certificate-page.html',
})
export class UploadACertificatePage {
  private readonly store = inject(TaxExemptionsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'organization/tax-exemptions/upload-a-certificate',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Upload a certificate',
      description: 'Add a new exemption proof.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = certificateDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
