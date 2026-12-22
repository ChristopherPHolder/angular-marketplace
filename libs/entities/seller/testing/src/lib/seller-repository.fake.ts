import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { SellerRepository } from '@marketplace/entities/seller/data-access';
import {
  Seller,
  SellerDraft,
  canSellerBecome,
  selectSellers,
} from '@marketplace/entities/seller/model';
import { sellerMother } from './seller.mother';

/**
 * Keeps sellers in memory and really lists, finds and changes them.
 * Tell it what there is with `setSellers()`.
 */
@Service({ autoProvided: false })
export class SellerRepositoryFake
  implements Pick<SellerRepository, keyof SellerRepository>
{
  private items: readonly Seller[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setSellers(items: readonly Seller[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getSellers(): readonly Seller[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Seller>> {
    this.check();
    return selectSellers(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Seller[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Seller> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no seller ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: SellerDraft): Promise<Seller> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = sellerMother.build({ status: 'pending', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<SellerDraft>): Promise<Seller> {
    const before = await this.get(id);
    if (changes.status && !canSellerBecome(before, changes.status)) {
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

export function provideSellerRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SellerRepositoryFake,
    { provide: SellerRepository, useExisting: SellerRepositoryFake },
  ]);
}
