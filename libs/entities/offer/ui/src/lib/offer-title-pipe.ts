import { Pipe, PipeTransform } from '@angular/core';
import { Offer, offerTitle } from '@marketplace/entities/offer/model';

/** What it is called: `{{ offer | offerTitle }}`. Nothing while there is none. */
@Pipe({ name: 'offerTitle' })
export class OfferTitlePipe implements PipeTransform {
  transform(offer: Offer | null | undefined): string {
    return offer ? offerTitle(offer) : '';
  }
}
