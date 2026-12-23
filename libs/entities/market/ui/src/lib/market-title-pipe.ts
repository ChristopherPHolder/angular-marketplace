import { Pipe, PipeTransform } from '@angular/core';
import { Market, marketTitle } from '@marketplace/entities/market/model';

/** What it is called: `{{ market | marketTitle }}`. Nothing while there is none. */
@Pipe({ name: 'marketTitle' })
export class MarketTitlePipe implements PipeTransform {
  transform(tradingMarket: Market | null | undefined): string {
    return tradingMarket ? marketTitle(tradingMarket) : '';
  }
}
