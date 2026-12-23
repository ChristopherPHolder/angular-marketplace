import { Pipe, PipeTransform } from '@angular/core';
import { Route, routeTitle } from '@marketplace/entities/route/model';

/** What it is called: `{{ route | routeTitle }}`. Nothing while there is none. */
@Pipe({ name: 'routeTitle' })
export class RouteTitlePipe implements PipeTransform {
  transform(route: Route | null | undefined): string {
    return route ? routeTitle(route) : '';
  }
}
