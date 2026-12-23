import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { VerificationStore } from '@marketplace/seller-success/verification/data-access';
import { certificateDraftFrom } from '../certificate-draft';
import { STEPS } from '../submit-business-proof-steps';

/** Upload a document that proves your business. */
@Component({
  selector: 'seller-success-submit-business-proof-page',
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
  templateUrl: './submit-business-proof-page.html',
})
export class SubmitBusinessProofPage {
  private readonly store = inject(VerificationStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'seller-success/verification/submit-business-proof',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Submit business proof',
      description: 'Upload a document that proves your business.',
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
