import { Pipe, PipeTransform } from '@angular/core';
import { Order, orderTitle } from '@marketplace/entities/order/model';

/** What it is called: `{{ order | orderTitle }}`. Nothing while there is none. */
@Pipe({ name: 'orderTitle' })
export class OrderTitlePipe implements PipeTransform {
  transform(order: Order | null | undefined): string {
    return order ? orderTitle(order) : '';
  }
}
