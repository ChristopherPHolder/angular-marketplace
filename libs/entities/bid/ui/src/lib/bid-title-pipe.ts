import { Pipe, PipeTransform } from '@angular/core';
import { Bid, bidTitle } from '@marketplace/entities/bid/model';

/** What it is called: `{{ bid | bidTitle }}`. Nothing while there is none. */
@Pipe({ name: 'bidTitle' })
export class BidTitlePipe implements PipeTransform {
  transform(bid: Bid | null | undefined): string {
    return bid ? bidTitle(bid) : '';
  }
}
