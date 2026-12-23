import { Pipe, PipeTransform } from '@angular/core';
import {
  PriceList,
  priceListTitle,
} from '@marketplace/entities/price-list/model';

/** What it is called: `{{ priceList | priceListTitle }}`. Nothing while there is none. */
@Pipe({ name: 'priceListTitle' })
export class PriceListTitlePipe implements PipeTransform {
  transform(priceList: PriceList | null | undefined): string {
    return priceList ? priceListTitle(priceList) : '';
  }
}
