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
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Who must agree before money is spent. */
@Service()
export class ApprovalRulesStore extends KindStore<
  ApprovalRule,
  ApprovalRuleDraft
> {
  protected readonly domain = 'organization/approval-rules';
  protected readonly loader = inject(ApprovalRuleLoader);
  protected readonly repository = inject(ApprovalRuleRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
