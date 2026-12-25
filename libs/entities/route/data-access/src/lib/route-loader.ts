import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Route } from '@marketplace/entities/route/model';
import { RouteRepository } from './route-repository';

/** Loads rounds for a page, and follows what is asked for. */
@Service()
export class RouteLoader extends KindLoader<Route> {
  protected readonly repository = inject(RouteRepository);
}
