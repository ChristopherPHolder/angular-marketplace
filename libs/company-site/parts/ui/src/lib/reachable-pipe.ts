import { Pipe, PipeTransform, inject } from '@angular/core';
import { OpenPlaces, Place } from './open-places';

/** `@for (way of ways | reachable; track way.path)`: only what is there. */
@Pipe({ name: 'reachable', pure: false })
export class ReachablePipe implements PipeTransform {
  private readonly places = inject(OpenPlaces);

  transform<T extends Place>(places: readonly T[]): readonly T[] {
    return this.places.among(places);
  }
}
