import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Route, RouteDraft } from '@marketplace/entities/route/model';
import {
  RouteLoader,
  RouteRepository,
} from '@marketplace/entities/route/data-access';
import { DriversStore } from '@marketplace/fleet/drivers/data-access';
import { VehiclesStore } from '@marketplace/fleet/vehicles/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Planning who drives where. */
@Service()
export class RoutesStore extends KindStore<Route, RouteDraft> {
  protected readonly domain = 'fleet/routes';
  protected readonly loader = inject(RouteLoader);
  protected readonly repository = inject(RouteRepository);
  protected override readonly moves = [
    'driving',
    'finished',
    'cancelled',
  ] as const;
  protected override readonly leavesTracesIn = [
    inject(DriversStore),
    inject(VehiclesStore),
  ];
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
