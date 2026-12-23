import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { SupplierRepository } from '@marketplace/entities/supplier/data-access';
import {
  Supplier,
  SupplierDraft,
  canSupplierBecome,
  selectSuppliers,
} from '@marketplace/entities/supplier/model';
import { supplierMother } from './supplier.mother';

/**
 * Keeps suppliers in memory and really lists, finds and changes them.
 * Tell it what there is with `setSuppliers()`.
 */
@Service({ autoProvided: false })
export class SupplierRepositoryFake
  implements Pick<SupplierRepository, keyof SupplierRepository>
{
  private items: readonly Supplier[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setSuppliers(items: readonly Supplier[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getSuppliers(): readonly Supplier[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Supplier>> {
    this.check();
    return selectSuppliers(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Supplier[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Supplier> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no supplier ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: SupplierDraft): Promise<Supplier> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = supplierMother.build({ status: 'proposed', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<SupplierDraft>): Promise<Supplier> {
    const before = await this.get(id);
    if (changes.status && !canSupplierBecome(before, changes.status)) {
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

export function provideSupplierRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SupplierRepositoryFake,
    { provide: SupplierRepository, useExisting: SupplierRepositoryFake },
  ]);
}
