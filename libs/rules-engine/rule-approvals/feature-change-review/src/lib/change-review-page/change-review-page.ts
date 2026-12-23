import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { businessRuleTitle } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleHighlight,
  BusinessRuleInspector,
  BusinessRuleLabel,
  BusinessRuleTile,
  BusinessRuleTitlePipe,
} from '@marketplace/entities/business-rule/ui';
import { RuleApprovalsStore } from '@marketplace/rules-engine/rule-approvals/data-access';
import { ChangeReviewPageFacts } from '../change-review-page-facts/change-review-page-facts';

/** What was there before, what is proposed, and why. */
@Component({
  selector: 'rules-engine-change-review-page',
  imports: [
    ActionsMenu,
    Arrangement,
    BusinessRuleHighlight,
    BusinessRuleInspector,
    BusinessRuleLabel,
    BusinessRuleTile,
    BusinessRuleTitlePipe,
    ChangeReviewPageFacts,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './change-review-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ChangeReviewPage {
  private readonly store = inject(RuleApprovalsStore);

  protected readonly id = injectRouteId();
  protected readonly businessRule = this.store.businessRule(this.id);
  private readonly around = this.store.businessRules(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const businessRule = this.businessRule.hasValue()
        ? this.businessRule.value()
        : undefined;
      return {
        title: businessRule ? businessRuleTitle(businessRule) : 'Change review',
        description: 'What was there before, what is proposed, and why.',
        isPrivate: true,
      };
    });
  }
}
