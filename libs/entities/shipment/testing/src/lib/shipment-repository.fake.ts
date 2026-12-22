import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ShipmentRepository } from '@marketplace/entities/shipment/data-access';
import {
  Shipment,
  ShipmentDraft,
  canShipmentBecome,
  selectShipments,
} from '@marketplace/entities/shipment/model';
import { shipmentMother } from './shipment.mother';

/**
 * Keeps deliveries in memory and really lists, finds and changes them.
 * Tell it what there is with `setShipments()`.
 */
@Service({ autoProvided: false })
export class ShipmentRepositoryFake
  implements Pick<ShipmentRepository, keyof ShipmentRepository>
{
  private items: readonly Shipment[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setShipments(items: readonly Shipment[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getShipments(): readonly Shipment[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Shipment>> {
    this.check();
    return selectShipments(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Shipment[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Shipment> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no delivery ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ShipmentDraft): Promise<Shipment> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = shipmentMother.build({ status: 'preparing', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ShipmentDraft>): Promise<Shipment> {
    const before = await this.get(id);
    if (changes.status && !canShipmentBecome(before, changes.status)) {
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

export function provideShipmentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ShipmentRepositoryFake,
    { provide: ShipmentRepository, useExisting: ShipmentRepositoryFake },
  ]);
}
