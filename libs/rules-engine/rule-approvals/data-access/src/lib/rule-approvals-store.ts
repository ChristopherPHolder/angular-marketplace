import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  ApprovalRule,
  ApprovalRuleDraft,
} from '@marketplace/entities/approval-rule/model';
import {
  ApprovalRuleLoader,
  ApprovalRuleRepository,
} from '@marketplace/entities/approval-rule/data-access';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';

/** A second pair of eyes before a rule takes effect. */
@Service()
export class RuleApprovalsStore extends KindStore<
  ApprovalRule,
  ApprovalRuleDraft
> {
  protected readonly domain = 'rules-engine/rule-approvals';
  protected readonly loader = inject(ApprovalRuleLoader);
  protected readonly repository = inject(ApprovalRuleRepository);
  protected override readonly moves = ['active', 'paused'] as const;
  readonly businessRules = moreOf(BusinessRuleLoader);
  readonly businessRule = oneOf(BusinessRuleLoader);
}
