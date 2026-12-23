import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  VehicleLoader,
  VehicleRepository,
} from '@marketplace/entities/vehicle/data-access';
import {
  Vehicle,
  VehicleDraft,
  VehicleStatus,
  nextVehicleStatuses,
} from '@marketplace/entities/vehicle/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<VehicleStatus>[] = [
  { value: 'workshop', label: 'Send to the workshop' },
  { value: 'ready', label: 'Ready for pickup' },
  { value: 'retired', label: 'Retire' },
];

/** Your vans, trucks and bikes. */
@Service()
export class VehiclesStore {
  private readonly vehiclesLoader = inject(VehicleLoader);
  private readonly repository = inject(VehicleRepository);
  private readonly version = signal(0);

  /** Vehicles, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Vehicle> | undefined> {
    const found = this.vehiclesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Vehicle | undefined> {
    return this.vehiclesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'ready' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(vehicle: Vehicle): readonly NextStep<VehicleStatus>[] {
    const next = nextVehicleStatuses(vehicle);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(vehicle: Vehicle, status: VehicleStatus): Promise<Vehicle> {
    const moved = await this.repository.change(vehicle.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: VehicleDraft): Promise<Vehicle> {
    const vehicle = await this.repository.create(draft);
    this.refresh();
    return vehicle;
  }

  async change(id: string, changes: Partial<VehicleDraft>): Promise<Vehicle> {
    const vehicle = await this.repository.change(id, changes);
    this.refresh();
    return vehicle;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
