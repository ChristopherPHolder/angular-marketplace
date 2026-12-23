import { Component, inject } from '@angular/core';
import { ApprovalsStore } from '@marketplace/automation/approvals/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../approval-chain-editor-steps';

/** Say who decides, and what happens when nobody answers. */
@Component({
  selector: 'automation-approval-chain-editor-page',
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
  templateUrl: './approval-chain-editor-page.html',
})
export class ApprovalChainEditorPage {
  private readonly store = inject(ApprovalsStore);

  protected readonly flow = injectFormFlow(
    'automation/approvals/approval-chain-editor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Approval chain editor',
      description: 'Say who decides, and what happens when nobody answers.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('approval-chain-editor', this.flow.answers()),
    );
  }
}
