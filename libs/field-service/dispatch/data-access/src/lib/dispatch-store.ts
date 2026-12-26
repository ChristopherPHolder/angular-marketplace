import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Route, RouteDraft } from '@marketplace/entities/route/model';
import {
  RouteLoader,
  RouteRepository,
} from '@marketplace/entities/route/data-access';
import { BookingLoader } from '@marketplace/entities/booking/data-access';

/** Who goes where, in which order. */
@Service()
export class DispatchStore extends KindStore<Route, RouteDraft> {
  protected readonly domain = 'field-service/dispatch';
  protected readonly loader = inject(RouteLoader);
  protected readonly repository = inject(RouteRepository);
  protected override readonly moves = [
    'driving',
    'finished',
    'cancelled',
  ] as const;
  readonly bookings = moreOf(BookingLoader);
  readonly booking = oneOf(BookingLoader);
}
