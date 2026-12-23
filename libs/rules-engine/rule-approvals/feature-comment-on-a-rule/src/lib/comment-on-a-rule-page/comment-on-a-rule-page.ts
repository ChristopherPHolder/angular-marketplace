import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RuleApprovalsStore } from '@marketplace/rules-engine/rule-approvals/data-access';
import { STEPS } from '../comment-on-a-rule-steps';

/** Ask or warn, without changing anything. */
@Component({
  selector: 'rules-engine-comment-on-a-rule-page',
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
  templateUrl: './comment-on-a-rule-page.html',
})
export class CommentOnARulePage {
  private readonly store = inject(RuleApprovalsStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/rule-approvals/comment-on-a-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Comment on a rule',
      description: 'Ask or warn, without changing anything.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('comment-on-a-rule', this.flow.answers()),
    );
  }
}
