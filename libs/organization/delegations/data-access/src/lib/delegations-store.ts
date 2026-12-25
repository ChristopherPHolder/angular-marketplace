import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { ApprovalRuleLoader } from '@marketplace/entities/approval-rule/data-access';

/** Who approves while somebody is away. */
@Service()
export class DelegationsStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'organization/delegations';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['active', 'blocked'] as const;
  readonly approvalRules = moreOf(ApprovalRuleLoader);
  readonly approvalRule = oneOf(ApprovalRuleLoader);
}
