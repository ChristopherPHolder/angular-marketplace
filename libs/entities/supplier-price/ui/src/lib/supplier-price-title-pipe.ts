import { Pipe, PipeTransform } from '@angular/core';
import {
  SupplierPrice,
  supplierPriceTitle,
} from '@marketplace/entities/supplier-price/model';

/** What it is called: `{{ supplierPrice | supplierPriceTitle }}`. Nothing while there is none. */
@Pipe({ name: 'supplierPriceTitle' })
export class SupplierPriceTitlePipe implements PipeTransform {
  transform(supplierPrice: SupplierPrice | null | undefined): string {
    return supplierPrice ? supplierPriceTitle(supplierPrice) : '';
  }
}
