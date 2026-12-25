import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Route, RouteDraft } from '@marketplace/entities/route/model';
import {
  RouteLoader,
  RouteRepository,
} from '@marketplace/entities/route/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** The round of whoever drives it. */
@Service()
export class MyTourStore extends KindStore<Route, RouteDraft> {
  protected readonly domain = 'fleet/my-tour';
  protected readonly loader = inject(RouteLoader);
  protected readonly repository = inject(RouteRepository);
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
