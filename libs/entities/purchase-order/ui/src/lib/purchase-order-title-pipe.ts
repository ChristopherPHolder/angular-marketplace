import { Pipe, PipeTransform } from '@angular/core';
import {
  PurchaseOrder,
  purchaseOrderTitle,
} from '@marketplace/entities/purchase-order/model';

/** What it is called: `{{ purchaseOrder | purchaseOrderTitle }}`. Nothing while there is none. */
@Pipe({ name: 'purchaseOrderTitle' })
export class PurchaseOrderTitlePipe implements PipeTransform {
  transform(purchaseOrder: PurchaseOrder | null | undefined): string {
    return purchaseOrder ? purchaseOrderTitle(purchaseOrder) : '';
  }
}
