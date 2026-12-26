import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { Listing, listingPrice } from '@marketplace/entities/listing/model';

/** What it costs, in words. */
export function listingPriceText(listing: Listing, texts: Texts): string {
  const { amount, onRequest } = listingPrice(listing);
  return onRequest ? texts.text('Price on request') : texts.money(amount);
}

/**
 * What it costs, in words: `{{ listing | listingPrice }}`. Where there is room
 * for what it cost before, `entity-price-label` says more.
 */
@Pipe({ name: 'listingPrice', pure: false })
export class ListingPricePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(listing: Listing): string {
    return listingPriceText(listing, this.texts);
  }
}
