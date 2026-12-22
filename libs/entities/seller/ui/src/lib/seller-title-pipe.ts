import { Pipe, PipeTransform } from '@angular/core';
import { Seller, sellerTitle } from '@marketplace/entities/seller/model';

/** What it is called: `{{ seller | sellerTitle }}`. Nothing while there is none. */
@Pipe({ name: 'sellerTitle' })
export class SellerTitlePipe implements PipeTransform {
  transform(seller: Seller | null | undefined): string {
    return seller ? sellerTitle(seller) : '';
  }
}
