import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { BidRepository } from '@marketplace/entities/bid/data-access';
import {
  Bid,
  BidDraft,
  canBidBecome,
  selectBids,
} from '@marketplace/entities/bid/model';
import { bidMother } from './bid.mother';

/**
 * Keeps bids in memory and really lists, finds and changes them.
 * Tell it what there is with `setBids()`.
 */
@Service({ autoProvided: false })
export class BidRepositoryFake
  implements Pick<BidRepository, keyof BidRepository>
{
  private items: readonly Bid[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setBids(items: readonly Bid[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getBids(): readonly Bid[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Bid>> {
    this.check();
    return selectBids(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Bid[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Bid> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no bid ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: BidDraft): Promise<Bid> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = bidMother.build({ status: 'leading', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<BidDraft>): Promise<Bid> {
    const before = await this.get(id);
    if (changes.status && !canBidBecome(before, changes.status)) {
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

export function provideBidRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BidRepositoryFake,
    { provide: BidRepository, useExisting: BidRepositoryFake },
  ]);
}
