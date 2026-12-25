import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { ApprovalRule } from '@marketplace/entities/approval-rule/model';
import { ApprovalRuleRepository } from './approval-rule-repository';

/** Loads approval rules for a page, and follows what is asked for. */
@Service()
export class ApprovalRuleLoader extends KindLoader<ApprovalRule> {
  protected readonly repository = inject(ApprovalRuleRepository);
}
