import { Pipe, PipeTransform } from '@angular/core';
import { Venue, venueTitle } from '@marketplace/entities/venue/model';

/** What it is called: `{{ venue | venueTitle }}`. Nothing while there is none. */
@Pipe({ name: 'venueTitle' })
export class VenueTitlePipe implements PipeTransform {
  transform(venue: Venue | null | undefined): string {
    return venue ? venueTitle(venue) : '';
  }
}
