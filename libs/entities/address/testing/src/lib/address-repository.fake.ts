import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { AddressRepository } from '@marketplace/entities/address/data-access';
import {
  Address,
  AddressDraft,
  selectAddresses,
} from '@marketplace/entities/address/model';
import { addressMother } from './address.mother';

/**
 * Keeps addresses in memory and really lists, finds and changes them.
 * Tell it what there is with `setAddresses()`.
 */
@Service({ autoProvided: false })
export class AddressRepositoryFake
  implements Pick<AddressRepository, keyof AddressRepository>
{
  private items: readonly Address[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setAddresses(items: readonly Address[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getAddresses(): readonly Address[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Address>> {
    this.check();
    return selectAddresses(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Address[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Address> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no address ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: AddressDraft): Promise<Address> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = addressMother.build({ ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<AddressDraft>): Promise<Address> {
    const before = await this.get(id);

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

export function provideAddressRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AddressRepositoryFake,
    { provide: AddressRepository, useExisting: AddressRepositoryFake },
  ]);
}
