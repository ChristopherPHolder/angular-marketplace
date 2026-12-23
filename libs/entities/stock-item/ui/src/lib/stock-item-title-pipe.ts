import { Pipe, PipeTransform } from '@angular/core';
import {
  StockItem,
  stockItemTitle,
} from '@marketplace/entities/stock-item/model';

/** What it is called: `{{ stockItem | stockItemTitle }}`. Nothing while there is none. */
@Pipe({ name: 'stockItemTitle' })
export class StockItemTitlePipe implements PipeTransform {
  transform(stockItem: StockItem | null | undefined): string {
    return stockItem ? stockItemTitle(stockItem) : '';
  }
}
