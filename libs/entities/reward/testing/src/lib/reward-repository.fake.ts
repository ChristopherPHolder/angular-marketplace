import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { RewardRepository } from '@marketplace/entities/reward/data-access';
import {
  Reward,
  RewardDraft,
  canRewardBecome,
  selectRewards,
} from '@marketplace/entities/reward/model';
import { rewardMother } from './reward.mother';

/**
 * Keeps rewards in memory and really lists, finds and changes them.
 * Tell it what there is with `setRewards()`.
 */
@Service({ autoProvided: false })
export class RewardRepositoryFake
  implements Pick<RewardRepository, keyof RewardRepository>
{
  private items: readonly Reward[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setRewards(items: readonly Reward[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getRewards(): readonly Reward[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Reward>> {
    this.check();
    return selectRewards(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Reward[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Reward> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no reward ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: RewardDraft): Promise<Reward> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = rewardMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<RewardDraft>): Promise<Reward> {
    const before = await this.get(id);
    if (changes.status && !canRewardBecome(before, changes.status)) {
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

export function provideRewardRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RewardRepositoryFake,
    { provide: RewardRepository, useExisting: RewardRepositoryFake },
  ]);
}
