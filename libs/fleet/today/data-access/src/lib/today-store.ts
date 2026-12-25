import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Route, RouteDraft } from '@marketplace/entities/route/model';
import {
  RouteLoader,
  RouteRepository,
} from '@marketplace/entities/route/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Deliveries of the day. */
@Service()
export class TodayStore extends KindStore<Route, RouteDraft> {
  protected readonly domain = 'fleet/today';
  protected readonly loader = inject(RouteLoader);
  protected readonly repository = inject(RouteRepository);
  protected override readonly moves = ['driving', 'finished'] as const;
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
