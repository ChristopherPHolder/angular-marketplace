import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Route, RouteDraft } from '@marketplace/entities/route/model';
import {
  RouteLoader,
  RouteRepository,
} from '@marketplace/entities/route/data-access';
import { RentalLoader } from '@marketplace/entities/rental/data-access';

/** Bringing rentals to people and fetching them again. */
@Service()
export class DeliveryRunsStore extends KindStore<Route, RouteDraft> {
  protected readonly domain = 'rentals/delivery-runs';
  protected readonly loader = inject(RouteLoader);
  protected readonly repository = inject(RouteRepository);
  protected override readonly moves = [
    'driving',
    'finished',
    'cancelled',
  ] as const;
  readonly rentals = moreOf(RentalLoader);
  readonly rental = oneOf(RentalLoader);
}
