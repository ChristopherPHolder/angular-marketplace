import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  ApprovalRule,
  ApprovalRuleDraft,
  APPROVAL_RULE_KIND,
} from '@marketplace/entities/approval-rule/model';

/** The approval rules of the current market, from our own backend. */
@Service()
export class ApprovalRuleRepository extends KindRepository<
  ApprovalRule,
  ApprovalRuleDraft
> {
  readonly kind = APPROVAL_RULE_KIND;
}
