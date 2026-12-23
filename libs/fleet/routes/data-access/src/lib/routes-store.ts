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
  RouteLoader,
  RouteRepository,
} from '@marketplace/entities/route/data-access';
import {
  Route,
  RouteDraft,
  RouteStatus,
  nextRouteStatuses,
} from '@marketplace/entities/route/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';
import { DriversStore } from '@marketplace/fleet/drivers/data-access';
import { VehiclesStore } from '@marketplace/fleet/vehicles/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RouteStatus>[] = [
  { value: 'driving', label: 'Start the round' },
  { value: 'finished', label: 'Finish' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Planning who drives where. */
@Service()
export class RoutesStore {
  private readonly routesLoader = inject(RouteLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly repository = inject(RouteRepository);
  private readonly drivers = inject(DriversStore);
  private readonly vehiclesStore = inject(VehiclesStore);
  private readonly version = signal(0);

  /** Rounds, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Route> | undefined> {
    const found = this.routesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Route | undefined> {
    return this.routesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'planned' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(route: Route): readonly NextStep<RouteStatus>[] {
    const next = nextRouteStatuses(route);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(route: Route, status: RouteStatus): Promise<Route> {
    const moved = await this.repository.change(route.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: RouteDraft): Promise<Route> {
    const route = await this.repository.create(draft);
    this.refresh();
    return route;
  }

  async change(id: string, changes: Partial<RouteDraft>): Promise<Route> {
    const route = await this.repository.change(id, changes);
    this.refresh();
    return route;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.drivers.refresh();
    this.vehiclesStore.refresh();
  }

  shipments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(request);
  }

  shipment(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
  }
}
