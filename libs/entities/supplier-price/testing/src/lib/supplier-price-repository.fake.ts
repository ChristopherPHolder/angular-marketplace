import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { SupplierPriceRepository } from '@marketplace/entities/supplier-price/data-access';
import {
  SupplierPrice,
  SupplierPriceDraft,
  canSupplierPriceBecome,
  selectSupplierPrices,
} from '@marketplace/entities/supplier-price/model';
import { supplierPriceMother } from './supplier-price.mother';

/**
 * Keeps supplier prices in memory and really lists, finds and changes them.
 * Tell it what there is with `setSupplierPrices()`.
 */
@Service({ autoProvided: false })
export class SupplierPriceRepositoryFake
  implements Pick<SupplierPriceRepository, keyof SupplierPriceRepository>
{
  private items: readonly SupplierPrice[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setSupplierPrices(items: readonly SupplierPrice[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getSupplierPrices(): readonly SupplierPrice[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<SupplierPrice>> {
    this.check();
    return selectSupplierPrices(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly SupplierPrice[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<SupplierPrice> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no supplier price ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: SupplierPriceDraft): Promise<SupplierPrice> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = supplierPriceMother.build({
      status: 'asked',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<SupplierPriceDraft>,
  ): Promise<SupplierPrice> {
    const before = await this.get(id);
    if (changes.status && !canSupplierPriceBecome(before, changes.status)) {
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

export function provideSupplierPriceRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SupplierPriceRepositoryFake,
    {
      provide: SupplierPriceRepository,
      useExisting: SupplierPriceRepositoryFake,
    },
  ]);
}
