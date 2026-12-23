import { Pipe, PipeTransform } from '@angular/core';
import {
  AuctionSale,
  auctionSaleTitle,
} from '@marketplace/entities/auction-sale/model';

/** What it is called: `{{ auctionSale | auctionSaleTitle }}`. Nothing while there is none. */
@Pipe({ name: 'auctionSaleTitle' })
export class AuctionSaleTitlePipe implements PipeTransform {
  transform(auctionSale: AuctionSale | null | undefined): string {
    return auctionSale ? auctionSaleTitle(auctionSale) : '';
  }
}
