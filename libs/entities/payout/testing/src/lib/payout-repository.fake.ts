import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { PayoutRepository } from '@marketplace/entities/payout/data-access';
import {
  Payout,
  PayoutDraft,
  canPayoutBecome,
  selectPayouts,
} from '@marketplace/entities/payout/model';
import { payoutMother } from './payout.mother';

/**
 * Keeps payouts in memory and really lists, finds and changes them.
 * Tell it what there is with `setPayouts()`.
 */
@Service({ autoProvided: false })
export class PayoutRepositoryFake
  implements Pick<PayoutRepository, keyof PayoutRepository>
{
  private items: readonly Payout[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setPayouts(items: readonly Payout[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getPayouts(): readonly Payout[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Payout>> {
    this.check();
    return selectPayouts(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Payout[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Payout> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no payout ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: PayoutDraft): Promise<Payout> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = payoutMother.build({ status: 'scheduled', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<PayoutDraft>): Promise<Payout> {
    const before = await this.get(id);
    if (changes.status && !canPayoutBecome(before, changes.status)) {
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

export function providePayoutRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PayoutRepositoryFake,
    { provide: PayoutRepository, useExisting: PayoutRepositoryFake },
  ]);
}
