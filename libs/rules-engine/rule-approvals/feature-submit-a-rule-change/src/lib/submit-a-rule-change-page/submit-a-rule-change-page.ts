import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RuleApprovalsStore } from '@marketplace/rules-engine/rule-approvals/data-access';
import { STEPS } from '../submit-a-rule-change-steps';

/** Explain the change, so the reviewer doesn’t have to guess. */
@Component({
  selector: 'rules-engine-submit-a-rule-change-page',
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
  templateUrl: './submit-a-rule-change-page.html',
})
export class SubmitARuleChangePage {
  private readonly store = inject(RuleApprovalsStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/rule-approvals/submit-a-rule-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Submit a rule change',
      description: 'Explain the change, so the reviewer doesn’t have to guess.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('submit-a-rule-change', this.flow.answers()),
    );
  }
}
