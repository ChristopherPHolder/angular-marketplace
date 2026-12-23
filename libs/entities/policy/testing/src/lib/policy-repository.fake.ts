import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { PolicyRepository } from '@marketplace/entities/policy/data-access';
import {
  Policy,
  PolicyDraft,
  canPolicyBecome,
  selectPolicies,
} from '@marketplace/entities/policy/model';
import { policyMother } from './policy.mother';

/**
 * Keeps policies in memory and really lists, finds and changes them.
 * Tell it what there is with `setPolicies()`.
 */
@Service({ autoProvided: false })
export class PolicyRepositoryFake
  implements Pick<PolicyRepository, keyof PolicyRepository>
{
  private items: readonly Policy[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setPolicies(items: readonly Policy[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getPolicies(): readonly Policy[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Policy>> {
    this.check();
    return selectPolicies(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Policy[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Policy> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no policy ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: PolicyDraft): Promise<Policy> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = policyMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<PolicyDraft>): Promise<Policy> {
    const before = await this.get(id);
    if (changes.status && !canPolicyBecome(before, changes.status)) {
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

export function providePolicyRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PolicyRepositoryFake,
    { provide: PolicyRepository, useExisting: PolicyRepositoryFake },
  ]);
}
