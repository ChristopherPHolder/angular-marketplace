import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CarrierRepository } from '@marketplace/entities/carrier/data-access';
import {
  Carrier,
  CarrierDraft,
  canCarrierBecome,
  selectCarriers,
} from '@marketplace/entities/carrier/model';
import { carrierMother } from './carrier.mother';

/**
 * Keeps carriers in memory and really lists, finds and changes them.
 * Tell it what there is with `setCarriers()`.
 */
@Service({ autoProvided: false })
export class CarrierRepositoryFake
  implements Pick<CarrierRepository, keyof CarrierRepository>
{
  private items: readonly Carrier[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setCarriers(items: readonly Carrier[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getCarriers(): readonly Carrier[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Carrier>> {
    this.check();
    return selectCarriers(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Carrier[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Carrier> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no carrier ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CarrierDraft): Promise<Carrier> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = carrierMother.build({ status: 'setup', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<CarrierDraft>): Promise<Carrier> {
    const before = await this.get(id);
    if (changes.status && !canCarrierBecome(before, changes.status)) {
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

export function provideCarrierRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CarrierRepositoryFake,
    { provide: CarrierRepository, useExisting: CarrierRepositoryFake },
  ]);
}
