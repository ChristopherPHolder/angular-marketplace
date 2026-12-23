import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ApprovalRulesStore } from '@marketplace/organization/approval-rules/data-access';
import { STEPS } from '../test-an-approval-rule-steps';

/** Try a made-up purchase before real ones depend on the rule. */
@Component({
  selector: 'organization-test-an-approval-rule-page',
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
  templateUrl: './test-an-approval-rule-page.html',
})
export class TestAnApprovalRulePage {
  private readonly store = inject(ApprovalRulesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'organization/approval-rules/test-an-approval-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Test an approval rule',
      description:
        'Try a made-up purchase before real ones depend on the rule.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'test-an-approval-rule',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
