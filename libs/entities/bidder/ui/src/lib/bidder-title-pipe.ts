import { Pipe, PipeTransform } from '@angular/core';
import { Bidder, bidderTitle } from '@marketplace/entities/bidder/model';

/** What it is called: `{{ bidder | bidderTitle }}`. Nothing while there is none. */
@Pipe({ name: 'bidderTitle' })
export class BidderTitlePipe implements PipeTransform {
  transform(bidder: Bidder | null | undefined): string {
    return bidder ? bidderTitle(bidder) : '';
  }
}
