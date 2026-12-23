import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RecruitmentStore } from '@marketplace/seller-relations/recruitment/data-access';
import { STEPS } from '../send-an-invitation-batch-steps';

/** Write once to many, but make it sound meant. */
@Component({
  selector: 'seller-relations-send-an-invitation-batch-page',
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
  templateUrl: './send-an-invitation-batch-page.html',
})
export class SendAnInvitationBatchPage {
  private readonly store = inject(RecruitmentStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/recruitment/send-an-invitation-batch',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send an invitation batch',
      description: 'Write once to many, but make it sound meant.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('send-an-invitation-batch', this.flow.answers()),
    );
  }
}
