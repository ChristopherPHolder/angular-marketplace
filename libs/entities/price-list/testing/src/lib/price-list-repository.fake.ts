import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { PriceListRepository } from '@marketplace/entities/price-list/data-access';
import {
  PriceList,
  PriceListDraft,
  canPriceListBecome,
  selectPriceLists,
} from '@marketplace/entities/price-list/model';
import { priceListMother } from './price-list.mother';

/**
 * Keeps price lists in memory and really lists, finds and changes them.
 * Tell it what there is with `setPriceLists()`.
 */
@Service({ autoProvided: false })
export class PriceListRepositoryFake
  implements Pick<PriceListRepository, keyof PriceListRepository>
{
  private items: readonly PriceList[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setPriceLists(items: readonly PriceList[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getPriceLists(): readonly PriceList[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<PriceList>> {
    this.check();
    return selectPriceLists(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly PriceList[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<PriceList> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no price list ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: PriceListDraft): Promise<PriceList> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = priceListMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<PriceListDraft>,
  ): Promise<PriceList> {
    const before = await this.get(id);
    if (changes.status && !canPriceListBecome(before, changes.status)) {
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

export function providePriceListRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PriceListRepositoryFake,
    { provide: PriceListRepository, useExisting: PriceListRepositoryFake },
  ]);
}
