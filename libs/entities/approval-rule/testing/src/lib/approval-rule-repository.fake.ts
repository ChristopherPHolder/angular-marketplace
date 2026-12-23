import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ApprovalRuleRepository } from '@marketplace/entities/approval-rule/data-access';
import {
  ApprovalRule,
  ApprovalRuleDraft,
  canApprovalRuleBecome,
  selectApprovalRules,
} from '@marketplace/entities/approval-rule/model';
import { approvalRuleMother } from './approval-rule.mother';

/**
 * Keeps approval rules in memory and really lists, finds and changes them.
 * Tell it what there is with `setApprovalRules()`.
 */
@Service({ autoProvided: false })
export class ApprovalRuleRepositoryFake
  implements Pick<ApprovalRuleRepository, keyof ApprovalRuleRepository>
{
  private items: readonly ApprovalRule[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setApprovalRules(items: readonly ApprovalRule[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getApprovalRules(): readonly ApprovalRule[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<ApprovalRule>> {
    this.check();
    return selectApprovalRules(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly ApprovalRule[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<ApprovalRule> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no approval rule ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ApprovalRuleDraft): Promise<ApprovalRule> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = approvalRuleMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<ApprovalRuleDraft>,
  ): Promise<ApprovalRule> {
    const before = await this.get(id);
    if (changes.status && !canApprovalRuleBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideApprovalRuleRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ApprovalRuleRepositoryFake,
    {
      provide: ApprovalRuleRepository,
      useExisting: ApprovalRuleRepositoryFake,
    },
  ]);
}
