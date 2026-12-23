import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { BusinessRuleRepository } from '@marketplace/entities/business-rule/data-access';
import {
  BusinessRule,
  BusinessRuleDraft,
  canBusinessRuleBecome,
  selectBusinessRules,
} from '@marketplace/entities/business-rule/model';
import { businessRuleMother } from './business-rule.mother';

/**
 * Keeps rules in memory and really lists, finds and changes them.
 * Tell it what there is with `setBusinessRules()`.
 */
@Service({ autoProvided: false })
export class BusinessRuleRepositoryFake
  implements Pick<BusinessRuleRepository, keyof BusinessRuleRepository>
{
  private items: readonly BusinessRule[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setBusinessRules(items: readonly BusinessRule[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getBusinessRules(): readonly BusinessRule[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<BusinessRule>> {
    this.check();
    return selectBusinessRules(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly BusinessRule[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<BusinessRule> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no rule ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: BusinessRuleDraft): Promise<BusinessRule> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = businessRuleMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<BusinessRuleDraft>,
  ): Promise<BusinessRule> {
    const before = await this.get(id);
    if (changes.status && !canBusinessRuleBecome(before, changes.status)) {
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

export function provideBusinessRuleRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BusinessRuleRepositoryFake,
    {
      provide: BusinessRuleRepository,
      useExisting: BusinessRuleRepositoryFake,
    },
  ]);
}
