import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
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
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ApprovalRule,
  approvalRuleTitle,
} from '@marketplace/entities/approval-rule/model';
import {
  ApprovalRuleCard,
  ApprovalRuleHighlight,
  ApprovalRuleInspector,
  ApprovalRuleLabel,
  ApprovalRuleTitlePipe,
} from '@marketplace/entities/approval-rule/ui';
import { ApprovalRulesStore } from '@marketplace/organization/approval-rules/data-access';
import { ApprovalRulePageFacts } from '../approval-rule-page-facts/approval-rule-page-facts';

/** The conditions, the steps and the approvers. */
@Component({
  selector: 'organization-approval-rule-page',
  imports: [
    ActionsMenu,
    Alert,
    ApprovalRuleCard,
    ApprovalRuleHighlight,
    ApprovalRuleInspector,
    ApprovalRuleLabel,
    ApprovalRulePageFacts,
    ApprovalRuleTitlePipe,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './approval-rule-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ApprovalRulePage {
  private readonly store = inject(ApprovalRulesStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly approvalRule = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const approvalRule = this.approvalRule.hasValue()
        ? this.approvalRule.value()
        : undefined;
      return {
        title: approvalRule ? approvalRuleTitle(approvalRule) : 'Approval rule',
        description: 'The conditions, the steps and the approvers.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<ApprovalRule>): Promise<void> {
    const approvalRule = this.approvalRule.value();
    if (!approvalRule) return;
    await this.saving.run(async () =>
      this.approvalRule.set(await this.store.change(approvalRule.id, changes)),
    );
  }
}
