import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { PlanRepository } from '@marketplace/entities/plan/data-access';
import {
  Plan,
  PlanDraft,
  canPlanBecome,
  selectPlans,
} from '@marketplace/entities/plan/model';
import { planMother } from './plan.mother';

/**
 * Keeps plans in memory and really lists, finds and changes them.
 * Tell it what there is with `setPlans()`.
 */
@Service({ autoProvided: false })
export class PlanRepositoryFake
  implements Pick<PlanRepository, keyof PlanRepository>
{
  private items: readonly Plan[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setPlans(items: readonly Plan[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getPlans(): readonly Plan[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Plan>> {
    this.check();
    return selectPlans(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Plan[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Plan> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no plan ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: PlanDraft): Promise<Plan> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = planMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<PlanDraft>): Promise<Plan> {
    const before = await this.get(id);
    if (changes.status && !canPlanBecome(before, changes.status)) {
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

export function providePlanRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PlanRepositoryFake,
    { provide: PlanRepository, useExisting: PlanRepositoryFake },
  ]);
}
