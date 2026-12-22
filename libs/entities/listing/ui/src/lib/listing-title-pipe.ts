import { Pipe, PipeTransform } from '@angular/core';
import { Listing, listingTitle } from '@marketplace/entities/listing/model';

/** What it is called: `{{ listing | listingTitle }}`. Nothing while there is none. */
@Pipe({ name: 'listingTitle' })
export class ListingTitlePipe implements PipeTransform {
  transform(listing: Listing | null | undefined): string {
    return listing ? listingTitle(listing) : '';
  }
}
