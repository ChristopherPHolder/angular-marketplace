import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { BudgetRepository } from '@marketplace/entities/budget/data-access';
import {
  Budget,
  BudgetDraft,
  canBudgetBecome,
  selectBudgets,
} from '@marketplace/entities/budget/model';
import { budgetMother } from './budget.mother';

/**
 * Keeps budgets in memory and really lists, finds and changes them.
 * Tell it what there is with `setBudgets()`.
 */
@Service({ autoProvided: false })
export class BudgetRepositoryFake
  implements Pick<BudgetRepository, keyof BudgetRepository>
{
  private items: readonly Budget[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setBudgets(items: readonly Budget[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getBudgets(): readonly Budget[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Budget>> {
    this.check();
    return selectBudgets(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Budget[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Budget> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no budget ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: BudgetDraft): Promise<Budget> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = budgetMother.build({ status: 'planned', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<BudgetDraft>): Promise<Budget> {
    const before = await this.get(id);
    if (changes.status && !canBudgetBecome(before, changes.status)) {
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

export function provideBudgetRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BudgetRepositoryFake,
    { provide: BudgetRepository, useExisting: BudgetRepositoryFake },
  ]);
}
