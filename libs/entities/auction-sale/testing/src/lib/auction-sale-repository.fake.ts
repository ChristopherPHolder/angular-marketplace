import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { AuctionSaleRepository } from '@marketplace/entities/auction-sale/data-access';
import {
  AuctionSale,
  AuctionSaleDraft,
  canAuctionSaleBecome,
  selectAuctionSales,
} from '@marketplace/entities/auction-sale/model';
import { auctionSaleMother } from './auction-sale.mother';

/**
 * Keeps auctions in memory and really lists, finds and changes them.
 * Tell it what there is with `setAuctionSales()`.
 */
@Service({ autoProvided: false })
export class AuctionSaleRepositoryFake
  implements Pick<AuctionSaleRepository, keyof AuctionSaleRepository>
{
  private items: readonly AuctionSale[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setAuctionSales(items: readonly AuctionSale[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getAuctionSales(): readonly AuctionSale[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<AuctionSale>> {
    this.check();
    return selectAuctionSales(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly AuctionSale[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<AuctionSale> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no auction ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: AuctionSaleDraft): Promise<AuctionSale> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = auctionSaleMother.build({
      status: 'planned',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<AuctionSaleDraft>,
  ): Promise<AuctionSale> {
    const before = await this.get(id);
    if (changes.status && !canAuctionSaleBecome(before, changes.status)) {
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

export function provideAuctionSaleRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AuctionSaleRepositoryFake,
    { provide: AuctionSaleRepository, useExisting: AuctionSaleRepositoryFake },
  ]);
}
