import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { GoalRepository } from '@marketplace/entities/goal/data-access';
import {
  Goal,
  GoalDraft,
  canGoalBecome,
  selectGoals,
} from '@marketplace/entities/goal/model';
import { goalMother } from './goal.mother';

/**
 * Keeps goals in memory and really lists, finds and changes them.
 * Tell it what there is with `setGoals()`.
 */
@Service({ autoProvided: false })
export class GoalRepositoryFake
  implements Pick<GoalRepository, keyof GoalRepository>
{
  private items: readonly Goal[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setGoals(items: readonly Goal[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getGoals(): readonly Goal[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Goal>> {
    this.check();
    return selectGoals(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Goal[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Goal> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no goal ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: GoalDraft): Promise<Goal> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = goalMother.build({ status: 'on-track', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<GoalDraft>): Promise<Goal> {
    const before = await this.get(id);
    if (changes.status && !canGoalBecome(before, changes.status)) {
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

export function provideGoalRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    GoalRepositoryFake,
    { provide: GoalRepository, useExisting: GoalRepositoryFake },
  ]);
}
