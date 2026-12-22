import { Pipe, PipeTransform } from '@angular/core';
import {
  VenueEvent,
  venueEventTitle,
} from '@marketplace/entities/venue-event/model';

/** What it is called: `{{ venueEvent | venueEventTitle }}`. Nothing while there is none. */
@Pipe({ name: 'venueEventTitle' })
export class VenueEventTitlePipe implements PipeTransform {
  transform(venueEvent: VenueEvent | null | undefined): string {
    return venueEvent ? venueEventTitle(venueEvent) : '';
  }
}
