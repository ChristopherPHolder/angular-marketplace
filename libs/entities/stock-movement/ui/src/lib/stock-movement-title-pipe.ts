import { Pipe, PipeTransform } from '@angular/core';
import {
  StockMovement,
  stockMovementTitle,
} from '@marketplace/entities/stock-movement/model';

/** What it is called: `{{ stockMovement | stockMovementTitle }}`. Nothing while there is none. */
@Pipe({ name: 'stockMovementTitle' })
export class StockMovementTitlePipe implements PipeTransform {
  transform(stockMovement: StockMovement | null | undefined): string {
    return stockMovement ? stockMovementTitle(stockMovement) : '';
  }
}
