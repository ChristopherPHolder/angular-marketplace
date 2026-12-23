import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { BidderRepository } from '@marketplace/entities/bidder/data-access';
import {
  Bidder,
  BidderDraft,
  canBidderBecome,
  selectBidders,
} from '@marketplace/entities/bidder/model';
import { bidderMother } from './bidder.mother';

/**
 * Keeps bidders in memory and really lists, finds and changes them.
 * Tell it what there is with `setBidders()`.
 */
@Service({ autoProvided: false })
export class BidderRepositoryFake
  implements Pick<BidderRepository, keyof BidderRepository>
{
  private items: readonly Bidder[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setBidders(items: readonly Bidder[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getBidders(): readonly Bidder[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Bidder>> {
    this.check();
    return selectBidders(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Bidder[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Bidder> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no bidder ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: BidderDraft): Promise<Bidder> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = bidderMother.build({ status: 'registered', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<BidderDraft>): Promise<Bidder> {
    const before = await this.get(id);
    if (changes.status && !canBidderBecome(before, changes.status)) {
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

export function provideBidderRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BidderRepositoryFake,
    { provide: BidderRepository, useExisting: BidderRepositoryFake },
  ]);
}
