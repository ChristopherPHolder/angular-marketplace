import { Pipe, PipeTransform } from '@angular/core';
import { Price, priceTitle } from '@marketplace/entities/price/model';

/** What it is called: `{{ price | priceTitle }}`. Nothing while there is none. */
@Pipe({ name: 'priceTitle' })
export class PriceTitlePipe implements PipeTransform {
  transform(price: Price | null | undefined): string {
    return price ? priceTitle(price) : '';
  }
}
