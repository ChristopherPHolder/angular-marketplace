import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Route,
  RouteDraft,
  ROUTE_KIND,
} from '@marketplace/entities/route/model';

/** The rounds of the current market, from our own backend. */
@Service()
export class RouteRepository extends KindRepository<Route, RouteDraft> {
  readonly kind = ROUTE_KIND;
}
