import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { SubscriptionRepository } from '@marketplace/entities/subscription/data-access';
import {
  Subscription,
  SubscriptionDraft,
  canSubscriptionBecome,
  selectSubscriptions,
} from '@marketplace/entities/subscription/model';
import { subscriptionMother } from './subscription.mother';

/**
 * Keeps subscriptions in memory and really lists, finds and changes them.
 * Tell it what there is with `setSubscriptions()`.
 */
@Service({ autoProvided: false })
export class SubscriptionRepositoryFake
  implements Pick<SubscriptionRepository, keyof SubscriptionRepository>
{
  private items: readonly Subscription[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setSubscriptions(items: readonly Subscription[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getSubscriptions(): readonly Subscription[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Subscription>> {
    this.check();
    return selectSubscriptions(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Subscription[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Subscription> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no subscription ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: SubscriptionDraft): Promise<Subscription> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = subscriptionMother.build({ status: 'trial', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<SubscriptionDraft>,
  ): Promise<Subscription> {
    const before = await this.get(id);
    if (changes.status && !canSubscriptionBecome(before, changes.status)) {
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

export function provideSubscriptionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SubscriptionRepositoryFake,
    {
      provide: SubscriptionRepository,
      useExisting: SubscriptionRepositoryFake,
    },
  ]);
}
