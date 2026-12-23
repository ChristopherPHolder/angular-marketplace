import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { VehicleRepository } from '@marketplace/entities/vehicle/data-access';
import {
  Vehicle,
  VehicleDraft,
  canVehicleBecome,
  selectVehicles,
} from '@marketplace/entities/vehicle/model';
import { vehicleMother } from './vehicle.mother';

/**
 * Keeps vehicles in memory and really lists, finds and changes them.
 * Tell it what there is with `setVehicles()`.
 */
@Service({ autoProvided: false })
export class VehicleRepositoryFake
  implements Pick<VehicleRepository, keyof VehicleRepository>
{
  private items: readonly Vehicle[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setVehicles(items: readonly Vehicle[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getVehicles(): readonly Vehicle[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Vehicle>> {
    this.check();
    return selectVehicles(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Vehicle[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Vehicle> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no vehicle ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: VehicleDraft): Promise<Vehicle> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = vehicleMother.build({ status: 'ready', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<VehicleDraft>): Promise<Vehicle> {
    const before = await this.get(id);
    if (changes.status && !canVehicleBecome(before, changes.status)) {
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

export function provideVehicleRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    VehicleRepositoryFake,
    { provide: VehicleRepository, useExisting: VehicleRepositoryFake },
  ]);
}
