import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ApprovalRuleLoader } from '@marketplace/entities/approval-rule/data-access';
import { ApprovalRule } from '@marketplace/entities/approval-rule/model';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';
import { BusinessRule } from '@marketplace/entities/business-rule/model';

/** Finds what the rule approvals of a page show. */
@Service()
export class RuleApprovalsStore {
  private readonly approvalRulesLoader = inject(ApprovalRuleLoader);
  private readonly businessRulesLoader = inject(BusinessRuleLoader);

  approvalRules(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<ApprovalRule> | undefined> {
    return this.approvalRulesLoader.list(request);
  }

  approvalRule(
    id: () => string | undefined,
  ): ResourceRef<ApprovalRule | undefined> {
    return this.approvalRulesLoader.one(id);
  }

  businessRules(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BusinessRule> | undefined> {
    return this.businessRulesLoader.list(request);
  }

  businessRule(
    id: () => string | undefined,
  ): ResourceRef<BusinessRule | undefined> {
    return this.businessRulesLoader.one(id);
  }
}
